'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { Loader2, MessageSquarePlus } from 'lucide-react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { UserProfile } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChatBox } from './components/chat-box';

const getChatId = (uid1: string, uid2: string): string => {
  return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
};

export default function ChatPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [conversations, setConversations] = useState<UserProfile[]>([]);
  const [selectedChat, setSelectedChat] = useState<UserProfile | null>(null);
  const [isLoadingConvos, setIsLoadingConvos] = useState(true);

  // This is a simplified way to find conversations.
  // A more robust solution would be to have a 'conversations' subcollection on each user.
  useEffect(() => {
    if (!firestore || !user) return;

    const findConversations = async () => {
      setIsLoadingConvos(true);
      try {
        const chatsCollection = collection(firestore, 'chats');
        const userChatsQuery = query(chatsCollection, where('__name__', 'array-contains', user.uid));
        
        // This is inefficient and just for demonstration. 
        // In a real app, you would store conversation metadata.
        const allUsersSnapshot = await getDocs(collection(firestore, 'users'));
        const allUsers = allUsersSnapshot.docs.map(d => d.data() as UserProfile);

        const convoPartners: UserProfile[] = [];
        for (const doc of allUsers) {
            if (doc.id === user.uid) continue;
            // A crude way to check if a chat exists.
            const chatId = getChatId(user.uid, doc.id);
            // This would be better with a dedicated lookup.
            // For now, we'll just show all other users as potential conversations.
            convoPartners.push(doc);
        }

        setConversations(convoPartners);

      } catch (error) {
        console.error("Error fetching conversations:", error);
      } finally {
        setIsLoadingConvos(false);
      }
    };
    
    // For demo, we just list all users.
    const listAllUsers = async () => {
         setIsLoadingConvos(true);
         const usersSnapshot = await getDocs(collection(firestore, 'users'));
         const users = usersSnapshot.docs.map(d => d.data() as UserProfile).filter(p => p.id !== user.uid);
         setConversations(users);
         setIsLoadingConvos(false);
    }

    listAllUsers();

  }, [firestore, user]);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="container max-w-screen-md py-12 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const selectedChatId = selectedChat ? getChatId(user.uid, selectedChat.id) : null;

  return (
    <div className="container max-w-screen-2xl py-12">
       <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
          {/* Conversation List */}
          <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
              <CardHeader>
                  <CardTitle>Conversations</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow overflow-y-auto">
                   {isLoadingConvos ? (
                       <div className="flex items-center justify-center h-full">
                           <Loader2 className="h-8 w-8 animate-spin text-primary" />
                       </div>
                   ) : conversations.length > 0 ? (
                        <div className="space-y-2">
                            {conversations.map(convoUser => (
                                <button
                                    key={convoUser.id}
                                    className={`w-full text-left p-2 rounded-lg flex items-center gap-3 transition-colors ${selectedChat?.id === convoUser.id ? 'bg-muted' : 'hover:bg-muted/50'}`}
                                    onClick={() => setSelectedChat(convoUser)}
                                >
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={convoUser.profilePictureURL} alt={convoUser.name} />
                                        <AvatarFallback>{convoUser.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{convoUser.name}</p>
                                        <p className="text-sm text-muted-foreground truncate">Start chatting...</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                   ) : (
                       <div className="text-center text-muted-foreground h-full flex flex-col items-center justify-center">
                           <p>No conversations yet.</p>
                           <Button variant="link" asChild>
                               <Link href="/hackers">Find someone to chat with!</Link>
                           </Button>
                       </div>
                   )}
              </CardContent>
          </Card>
          
          {/* Chat Window */}
          <Card className="md:col-span-3 lg:col-span-2 flex flex-col">
               {selectedChat && selectedChatId ? (
                   <>
                    <CardHeader>
                        <CardTitle>Chat with {selectedChat.name}</CardTitle>
                    </CardHeader>
                    <ChatBox chatId={selectedChatId} currentUser={user} otherUser={selectedChat} />
                   </>
               ) : (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                        <MessageSquarePlus className="h-16 w-16 mb-4" />
                        <h2 className="text-xl font-semibold">Select a conversation</h2>
                        <p>Choose a user from the list to start chatting.</p>
                    </div>
               )}
          </Card>
       </div>
    </div>
  );
}
