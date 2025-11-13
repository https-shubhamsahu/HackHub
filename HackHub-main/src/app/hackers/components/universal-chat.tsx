'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useUser } from '@/firebase';
import { ChatBox } from '@/app/chat/components/chat-box';

export function UniversalChat() {
    const { user } = useUser();

    if (!user) {
        return (
             <Card className="h-full">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Community Chat</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className='text-muted-foreground'>Please log in to join the chat.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Community Chat</CardTitle>
            </CardHeader>
            <ChatBox chatId="hackers-global-chat" currentUser={user} />
        </Card>
    );
}
