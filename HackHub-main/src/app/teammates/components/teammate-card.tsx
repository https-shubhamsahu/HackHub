import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import type { TeammateSuggestion } from '@/lib/types';
import { Progress } from '@/components/ui/progress';

interface TeammateCardProps {
  suggestion: TeammateSuggestion;
}

export function TeammateCard({ suggestion }: TeammateCardProps) {
  const whatsappLink = `https://wa.me/?text=Hey%20${suggestion.name.split(' ')[0]},%20I%20found%20you%20on%20HackHub%20and%20would%20love%20to%20connect%20about%20potential%20hackathon%20projects!`;

  return (
    <Card className="bg-background/95 hover:bg-background/90 transition-colors duration-300 flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border-2 border-primary">
            <AvatarImage src={suggestion.profilePictureUrl} alt={suggestion.name} data-ai-hint="person portrait" />
            <AvatarFallback>{suggestion.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="font-headline text-xl">{suggestion.name}</CardTitle>
            <div className="flex items-center gap-2 mt-1">
                <Progress value={suggestion.matchScore * 100} className="w-24 h-2 [&>*]:bg-primary" />
                <span className="text-sm font-medium text-muted-foreground">{(suggestion.matchScore * 100).toFixed(0)}% Match</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="mb-4">{suggestion.description}</CardDescription>
        <div className="flex flex-wrap gap-2">
          {suggestion.skills.map((skill) => (
            <Badge key={skill} variant="secondary">{skill}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full font-semibold">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" /> Start Chat
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
