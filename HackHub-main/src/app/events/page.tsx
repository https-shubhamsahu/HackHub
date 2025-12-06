"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";

// Mock Data
const mockEvents = [
  {
    id: 1,
    title: "Intro to AI & Machine Learning",
    description: "Learn the basics of AI and ML with hands-on examples using Python and TensorFlow.",
    date: "Oct 15, 2025",
    time: "2:00 PM - 4:00 PM",
    location: "TSEC Seminar Hall",
    attendees: 45,
    category: "Workshop"
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    description: "A crash course on modern web development with React, Next.js, and Tailwind CSS.",
    date: "Oct 20, 2025",
    time: "10:00 AM - 1:00 PM",
    location: "Online (Zoom)",
    attendees: 120,
    category: "Bootcamp"
  },
  {
    id: 3,
    title: "Hackathon Team Building",
    description: "Meet potential teammates for the upcoming Global Hackathon. Networking and ice-breaking session.",
    date: "Oct 25, 2025",
    time: "5:00 PM - 7:00 PM",
    location: "TSEC Canteen",
    attendees: 30,
    category: "Networking"
  }
];

export default function EventsPage() {
  return (
    <div className="container max-w-screen-2xl py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          Events & Workshops
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Discover skill-building opportunities like workshops, webinars, and community events to level up your game.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockEvents.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge>{event.category}</Badge>
                <div className="flex items-center text-muted-foreground text-sm">
                  <Users className="h-4 w-4 mr-1" />
                  {event.attendees}
                </div>
              </div>
              <CardTitle className="text-xl">{event.title}</CardTitle>
              <CardDescription className="line-clamp-2">{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2 text-sm">
              <div className="flex items-center text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                {event.date} • {event.time}
              </div>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                {event.location}
              </div>
            </CardContent>
            <CardFooter className="pt-2">
              <Button className="w-full">Register Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
