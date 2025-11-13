
'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Globe, MapPin, Users, Plus, Check, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Event, UserProfile } from '@/lib/types';
import { useUser, useFirestore, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { doc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { format } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


function AttendeeAvatars({ attendeeIds }: { attendeeIds: string[] }) {
    const firestore = useFirestore();
    const MAX_VISIBLE = 4;

    const visibleAttendees = attendeeIds.slice(0, MAX_VISIBLE);
    const hiddenCount = attendeeIds.length - visibleAttendees.length;

    return (
        <TooltipProvider>
            <div className="flex items-center">
                <div className="flex -space-x-2">
                    {visibleAttendees.map(userId => (
                        <AttendeeAvatar key={userId} userId={userId} />
                    ))}
                </div>
                {hiddenCount > 0 && (
                    <div className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                        +{hiddenCount}
                    </div>
                )}
            </div>
        </TooltipProvider>
    );
}

function AttendeeAvatar({ userId }: { userId: string }) {
    const firestore = useFirestore();
    const userRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'users', userId);
    }, [firestore, userId]);
    const { data: userProfile } = useDoc<UserProfile>(userRef);

    return (
        <Tooltip>
            <TooltipTrigger>
                <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={userProfile?.profilePictureURL} alt={userProfile?.name} />
                    <AvatarFallback>{userProfile?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
            </TooltipTrigger>
            <TooltipContent>
                <p>{userProfile?.name || 'Loading...'}</p>
            </TooltipContent>
        </Tooltip>
    );
}

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const { user } = useUser();
  const firestore = useFirestore();

  const eventRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'events', event.id);
  }, [firestore, event.id]);

  const { data: liveEvent } = useDoc<Event>(eventRef);
  const displayEvent = liveEvent || event;

  const isAttending = useMemo(() => {
    return user ? displayEvent.attendeeIds.includes(user.uid) : false;
  }, [displayEvent.attendeeIds, user]);

  const handleAttendanceToggle = () => {
    if (!user || !eventRef) return;
    const operation = isAttending ? arrayRemove(user.uid) : arrayUnion(user.uid);
    updateDocumentNonBlocking(eventRef, { attendeeIds: operation });
  };
  
  const isLive = new Date() > new Date(displayEvent.dateTime) && new Date() < new Date(new Date(displayEvent.dateTime).getTime() + 2 * 60 * 60 * 1000); // Assuming 2h duration
  const isPast = new Date() > new Date(displayEvent.dateTime);

  return (
    <div className="p-[1px] relative group overflow-hidden rounded-lg">
      {isLive && (
         <div className="absolute top-4 right-4 z-20">
             <Badge className="bg-red-600 text-white border-red-600 animate-pulse">LIVE</Badge>
         </div>
      )}
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 revolving-border"></div>
      <Card className={cn(
        "flex flex-col h-full bg-background transition-all duration-300 ease-in-out relative z-10 rounded-lg",
        "group-hover:bg-background/95",
        isPast && "opacity-60"
      )}>
        <CardHeader>
            <div className="flex justify-between items-start gap-4">
                <CardTitle className="font-headline text-xl mb-2">{displayEvent.title}</CardTitle>
                <Badge variant="secondary" className="capitalize whitespace-nowrap">{displayEvent.domain}</Badge>
            </div>
            <p className="text-sm text-muted-foreground font-semibold">Hosted by {displayEvent.host}</p>
            <CardDescription>{displayEvent.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          <div className="flex items-center text-sm text-muted-foreground gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{format(new Date(displayEvent.dateTime), 'MMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{format(new Date(displayEvent.dateTime), 'h:mm a')}</span>
            </div>
          </div>
           <div className="flex items-center text-sm text-muted-foreground gap-2">
             {displayEvent.mode === 'Online' ? <Globe className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
             <span>{displayEvent.mode}</span>
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{displayEvent.attendeeIds.length} attending</span>
            </div>
            <AttendeeAvatars attendeeIds={displayEvent.attendeeIds} />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-2">
            {!isPast && (
                <Button 
                    variant={isAttending ? "secondary" : "default"} 
                    className="w-full font-semibold"
                    onClick={handleAttendanceToggle}
                    disabled={!user}
                >
                    {isAttending ? <Check className="mr-2" /> : <Plus className="mr-2" />}
                    {isAttending ? "You're Attending" : "I'm Attending"}
                </Button>
            )}
             <Button asChild className="w-full font-semibold" variant={isPast ? 'default' : 'outline'}>
                <Link href={displayEvent.registrationLink} target="_blank">
                {isPast ? 'View Recording' : 'Register'} <ExternalLink className="ml-2" />
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
