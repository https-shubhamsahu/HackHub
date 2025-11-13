
"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MultiSelect } from '@/components/ui/multi-select';
import { SKILLS_OPTIONS, INTERESTS_OPTIONS, ROLE_OPTIONS, MOTIVATION_OPTIONS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { User } from 'firebase/auth';
import type { UserProfile } from '@/lib/types';
import { useFirestore, setDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const profileFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  college: z.string().min(3, { message: "College name is required." }),
  branch: z.string().min(2, { message: "Branch is required." }),
  year: z.coerce.number().min(1).max(5),
  skills: z.array(z.string()).min(1, { message: "Select at least one skill." }),
  interests: z.array(z.string()).min(1, { message: "Select at least one interest." }),
  role: z.string({ required_error: "Please select a role." }),
  motivation: z.string({ required_error: "Please select your motivation." }),
  profilePictureURL: z.string().url().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

interface ProfileFormProps {
    onSave: () => void;
    user: User;
    userProfile: UserProfile | null;
}

export function ProfileForm({ onSave, user, userProfile }: ProfileFormProps) {
    const { toast } = useToast();
    const firestore = useFirestore();

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            name: userProfile?.name || user.displayName || '',
            college: userProfile?.college || '',
            branch: userProfile?.branch || '',
            year: userProfile?.year || 1,
            skills: userProfile?.skills || [],
            interests: userProfile?.interests || [],
            role: userProfile?.role || '',
            motivation: userProfile?.motivation || '',
        }
    });
    
    async function onSubmit(data: ProfileFormValues) {
        if (!user) {
            toast({ variant: "destructive", title: "Error", description: "You must be logged in." });
            return;
        }

        try {
            const userRef = doc(firestore, 'users', user.uid);
            const profileData: UserProfile = {
                id: user.uid,
                ...data,
                profilePictureURL: user.photoURL || `https://picsum.photos/seed/${user.uid}/200/200`
            };

            setDocumentNonBlocking(userRef, profileData, { merge: true });

            toast({
                title: "Profile Saved!",
                description: "Your profile has been updated.",
            });
            onSave();
        } catch (error) {
            console.error("Error saving profile: ", error);
            toast({
                variant: "destructive",
                title: "Uh oh! Something went wrong.",
                description: "There was a problem saving your profile.",
            });
        }
    }

  return (
    <Form {...form}>
        <Card className="bg-background/95 border-primary/50">
            <CardHeader>
                <CardTitle className="font-headline">Edit Your Profile</CardTitle>
            </CardHeader>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/200/200`} data-ai-hint="person portrait" />
                        <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <Button type="button" variant="outline">
                        <Camera className="mr-2 h-4 w-4" />
                        Change Picture
                    </Button>
                </div>
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                        <Input {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="college"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>College</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="branch"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Branch</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Year of Study</FormLabel>
                        <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={String(field.value)}>
                            <FormControl>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="1">1st Year</SelectItem>
                                <SelectItem value="2">2nd Year</SelectItem>
                                <SelectItem value="3">3rd Year</SelectItem>
                                <SelectItem value="4">4th Year</SelectItem>
                                <SelectItem value="5">5th Year</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Skills</FormLabel>
                            <MultiSelect 
                                name={field.name} 
                                options={SKILLS_OPTIONS} 
                                placeholder="Select skills..." 
                                defaultValues={field.value} 
                            />
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="interests"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Interests</FormLabel>
                            <MultiSelect 
                                name={field.name} 
                                options={INTERESTS_OPTIONS} 
                                placeholder="Select interests..." 
                                defaultValues={field.value} 
                            />
                            <FormMessage />
                        </FormItem>
                    )}
                />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Preferred Role</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {ROLE_OPTIONS.map(role => <SelectItem key={role} value={role} className="capitalize">{role}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="motivation"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Motivation</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select a motivation" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {MOTIVATION_OPTIONS.map(m => <SelectItem key={m} value={m} className="capitalize">{m}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            </CardContent>
            <CardFooter>
            <Button type="submit" className="ml-auto font-semibold">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
            </Button>
            </CardFooter>
        </form>
        </Card>
    </Form>
  );
}
