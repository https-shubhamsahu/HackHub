"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Github, Linkedin, MapPin, Briefcase } from "lucide-react";

// Mock Data
const mockProfile = {
  displayName: "Alex Developer",
  email: "alex@example.com",
  photoURL: "https://github.com/shadcn.png",
  bio: "Full-stack developer passionate about building scalable web applications and AI integration. Always learning and exploring new technologies.",
  skills: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Firebase", "AI/ML"],
  interests: ["Hackathons", "Open Source", "Web3", "Generative AI"],
  experience: "Intermediate",
  github: "https://github.com/alexdev",
  linkedin: "https://linkedin.com/in/alexdev",
  location: "San Francisco, CA",
  role: "Software Engineer"
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="container max-w-screen-md py-12">
      <div className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          Your Profile
        </h1>
        <p className="text-lg text-muted-foreground">
          Manage your public profile and settings.
        </p>
      </div>

      <Card>
        <CardHeader className="relative">
          <div className="absolute top-4 right-4">
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? "Save Changes" : "Edit Profile"}
            </Button>
          </div>
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={mockProfile.photoURL} alt={mockProfile.displayName} />
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl">{mockProfile.displayName}</CardTitle>
            <p className="text-muted-foreground flex items-center gap-2 mt-1">
              <Mail className="h-4 w-4" /> {mockProfile.email}
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">About</h3>
            <p className="text-muted-foreground">{mockProfile.bio}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Briefcase className="h-4 w-4" /> Role
              </h3>
              <p className="text-muted-foreground">{mockProfile.role}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Location
              </h3>
              <p className="text-muted-foreground">{mockProfile.location}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {mockProfile.skills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {mockProfile.interests.map((interest) => (
                <Badge key={interest} variant="outline">{interest}</Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <a href={mockProfile.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="h-6 w-6" />
            </a>
            <a href={mockProfile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
