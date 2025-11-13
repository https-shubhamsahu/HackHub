'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, serverTimestamp, Timestamp } from 'firebase/firestore';
import type { ChatMessage, UserProfile } from '@/lib/types';
import type { User } from 'firebase/auth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';

interface ChatBoxProps {
    chatId: string;
    currentUser: User;
    otherUser?: UserProfile;
}

function ChatMessageBubble({ message, isSender, senderProfile }: { message: ChatMessage; isSender: boolean; senderProfile?: UserProfile }) {
    const name = isSender ? 'You' : senderProfile?.name || '...';
    const avatarUrl = isSender ? undefined : senderProfile?.profilePictureURL;
    const avatarFallback = name.charAt(0);

    return (
        <div className={cn("flex items-start gap-3", isSender ? "justify-end" : "justify-start")}>
            {!isSender && (
                <Avatar className="h-8 w-8">
                    <AvatarImage src={avatarUrl} />
                    <AvatarFallback>{avatarFallback}</AvatarFallback>
                </Avatar>
            )}
            <div className={cn(
                "max-w-[75%] rounded-lg p-3 text-sm",
                isSender ? "bg-primary text-primary-foreground" : "bg-muted"
            )}>
                <p className="font-semibold mb-1">{name}</p>
                <p>{message.text}</p>
                <p className="text-xs opacity-70 mt-2 text-right">
                    {message.timestamp ? formatDistanceToNow((message.timestamp as Timestamp).toDate(), { addSuffix: true }) : 'sending...'}
                </p>
            </div>
        </div>
    )
}

function SenderProfile({ senderId }: { senderId: string }) {
    const firestore = useFirestore();
    const userRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'users', senderId);
    }, [firestore, senderId]);

    const { data: userProfile } = useDoc<UserProfile>(userRef);
    return <span data-sender-id={senderId} data-name={userProfile?.name} />;
}


export function ChatBox({ chatId, currentUser, otherUser }: ChatBoxProps) {
    const [newMessage, setNewMessage] = useState('');
    const firestore = useFirestore();
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const messagesCollectionRef = useMemoFirebase(() => {
        if (!firestore || !chatId) return null;
        return collection(firestore, `chats/${chatId}/messages`);
    }, [firestore, chatId]);

    const messagesQuery = useMemoFirebase(() => {
        if (!messagesCollectionRef) return null;
        return query(messagesCollectionRef, orderBy('timestamp', 'asc'));
    }, [messagesCollectionRef]);

    const { data: messages, isLoading } = useCollection<ChatMessage>(messagesQuery);
    
    // Create a map of sender profiles to avoid re-fetching in a loop
    const senderProfiles = useMemo(() => {
        if (!messages) return new Map();
        const profileMap = new Map<string, UserProfile>();
        messages.forEach(msg => {
            if (!profileMap.has(msg.senderId)) {
                // This will be filled by the useDoc hooks in the MessageSender component
            }
        });
        return profileMap;
    }, [messages]);

    const [senderProfileData, setSenderProfileData] = useState<Record<string, UserProfile | undefined>>({});

    const uniqueSenderIds = useMemo(() => {
        if (!messages) return [];
        return [...new Set(messages.map(m => m.senderId))];
    }, [messages]);


    useEffect(() => {
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }
    }, [messages]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !messagesCollectionRef) return;

        const messageData: Omit<ChatMessage, 'id'> = {
            text: newMessage.trim(),
            senderId: currentUser.uid,
            timestamp: serverTimestamp(),
        };

        addDocumentNonBlocking(messagesCollectionRef, messageData);
        setNewMessage('');
    };

    return (
        <div className="flex flex-col h-full flex-grow">
            <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {isLoading && <p className="text-center text-muted-foreground">Loading messages...</p>}
                    {messages && messages.length === 0 && <p className="text-center text-muted-foreground">No messages yet. Start the conversation!</p>}
                    {messages?.map(message => (
                       <MessageRenderer key={message.id} message={message} currentUser={currentUser} otherUser={otherUser} />
                    ))}
                </div>
            </ScrollArea>
            <div className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                    <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        autoComplete="off"
                    />
                    <Button type="submit" size="icon" disabled={!newMessage.trim()}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </div>
        </div>
    );
}

// A helper component to fetch sender profile inside the loop
function MessageRenderer({ message, currentUser, otherUser }: { message: ChatMessage, currentUser: User, otherUser?: UserProfile }) {
    const isSender = message.senderId === currentUser.uid;
    const firestore = useFirestore();

    const senderProfileRef = useMemoFirebase(() => {
        if (isSender || !firestore) return null;
        return doc(firestore, 'users', message.senderId);
    }, [firestore, message.senderId, isSender]);

    const { data: senderProfile } = useDoc<UserProfile>(senderProfileRef);
    
    // If it's a private chat and we already have the other user's profile, use it.
    if (otherUser && message.senderId === otherUser.id) {
        return <ChatMessageBubble message={message} isSender={false} senderProfile={otherUser} />
    }

    return <ChatMessageBubble message={message} isSender={isSender} senderProfile={senderProfile || undefined} />
}
