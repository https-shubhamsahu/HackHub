'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { HackathonPost } from '@/lib/types';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

const postFormSchema = z.object({
    title: z.string().min(5, { message: "Title must be at least 5 characters." }),
    domain: z.string({ required_error: "Please select a domain." }),
    summary: z.string().min(10, { message: "Summary must be at least 10 characters." }).max(200, { message: "Summary must not exceed 200 characters." }),
    teamSize: z.string().min(1, { message: "Team size is required." }),
    deadline: z.date({ required_error: "A deadline is required." }),
    registrationLink: z.string().url({ message: "Please enter a valid URL." }),
});

type PostFormValues = z.infer<typeof postFormSchema>;

interface PostFormProps {
    onPostCreated: () => void;
}

export function PostForm({ onPostCreated }: PostFormProps) {
    const { toast } = useToast();
    const firestore = useFirestore();
    const { user } = useUser();

    const form = useForm<PostFormValues>({
        resolver: zodResolver(postFormSchema),
        defaultValues: {
            title: '',
            domain: '',
            summary: '',
            teamSize: '',
            registrationLink: '',
        }
    });

    async function onSubmit(data: PostFormValues) {
        if (!firestore || !user) {
            toast({
                variant: "destructive",
                title: "Authentication Error",
                description: "You must be logged in to post a project.",
            });
            return;
        }

        const postsCollection = collection(firestore, 'hackathonPosts');

        const newPost: Omit<HackathonPost, 'id'> = {
            ...data,
            deadline: data.deadline,
            upvotes: 0,
            downvotes: 0,
            interestedUserIds: [user.uid],
            authorId: user.uid,
        };
        
        try {
            addDocumentNonBlocking(postsCollection, newPost);
            
            toast({
                title: "Project Posted!",
                description: "Your project is now live for others to see.",
            });
            
            form.reset();
            onPostCreated();
        } catch(error) {
            console.error("Error creating post: ", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not post your project. Please try again.",
            });
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 px-1">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Project Title</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., AI-Powered Note Taker" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="summary"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Short Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Briefly describe your project or idea..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="domain"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Domain</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue placeholder="Select a domain" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {['AI', 'Web', 'IoT', 'Robotics', 'Open Source', 'Cybersecurity', 'Design', 'Other'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="teamSize"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Team Size</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., 2-4 Members" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="deadline"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>Deadline</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "pl-3 text-left font-normal",
                                                    !field.value && "text-muted-foreground"
                                                )}
                                            >
                                                {field.value ? (
                                                    format(field.value, "PPP")
                                                ) : (
                                                    <span>Pick a date</span>
                                                )}
                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            disabled={(date) => date < new Date()}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                 <FormField
                    control={form.control}
                    name="registrationLink"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Registration / Info Link</FormLabel>
                            <FormControl>
                                <Input placeholder="https://example.com/hackathon" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" className="w-full font-semibold" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Posting...' : <><Save className="mr-2 h-4 w-4" />Post Project</>}
                </Button>
            </form>
        </Form>
    );
}

    