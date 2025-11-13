
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Edit } from 'lucide-react';
import type { UserProfile } from '@/lib/types';

export function ProfileDisplay({ onEdit, userProfile }: { onEdit: () => void, userProfile: UserProfile }) {

    return (
        <Card className="bg-background/95">
            <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={userProfile.profilePictureURL} data-ai-hint="person portrait" />
                    <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="font-headline text-2xl">{userProfile.name}</CardTitle>
                    <p className="text-muted-foreground">{userProfile.college}</p>
                    <p className="text-sm text-muted-foreground">{userProfile.branch} - {userProfile.year}rd Year</p>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <h3 className="font-semibold">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {userProfile.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                    </div>
                </div>
                <div className="space-y-2">
                    <h3 className="font-semibold">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                        {userProfile.interests.map(interest => <Badge key={interest} variant="secondary">{interest}</Badge>)}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <h3 className="font-semibold">Preferred Role</h3>
                        <p className="capitalize text-muted-foreground">{userProfile.role}</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-semibold">Motivation</h3>
                        <p className="capitalize text-muted-foreground">{userProfile.motivation}</p>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={onEdit} className="ml-auto font-semibold">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                </Button>
            </CardFooter>
        </Card>
    );
}
