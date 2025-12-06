'use client';

import { useState } from 'react';
import { Loader2, MessageSquarePlus, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Mock Data
const mockConversations = [
  { id: '1', name: 'Sarah Chen', profilePictureURL: 'https://github.com/shadcn.png', lastMessage: 'Hey, are you going to the hackathon?' },
  { id: '2', name: 'Mike Ross', profilePictureURL: '', lastMessage: 'I can help with the backend.' },
  { id: '3', name: 'Jessica Pearson', profilePictureURL: '', lastMessage: 'Let\'s meet at 5 PM.' },
];

const mockMessages = [
  { id: '1', senderId: 'other', text: 'Hey! I saw your profile. Are you looking for a team?', timestamp: '10:00 AM' },
  { id: '2', senderId: 'me', text: 'Hi! Yes, I am. I do frontend development.', timestamp: '10:05 AM' },
  { id: '3', senderId: 'other', text: 'Great! We need a frontend dev. We are building a fintech app.', timestamp: '10:10 AM' },
];

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<typeof mockConversations[0] | null>(null);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), senderId: 'me', text: newMessage, timestamp: 'Now' }]);
    setNewMessage('');
  };

  return (
    <div className="container max-w-screen-2xl py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
        {/* Conversation List */}
        <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Conversations</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow overflow-y-auto">
            <div className="space-y-2">
              {mockConversations.map(convoUser => (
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
                    <p className="text-sm text-muted-foreground truncate">{convoUser.lastMessage}</p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="md:col-span-3 lg:col-span-2 flex flex-col">
          {selectedChat ? (
            <>
              <CardHeader className="border-b">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedChat.profilePictureURL} alt={selectedChat.name} />
                    <AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle>{selectedChat.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col p-0">
                <div className="flex-grow overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] rounded-lg p-3 ${msg.senderId === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <p>{msg.text}</p>
                        <p className="text-xs opacity-70 mt-1 text-right">{msg.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button size="icon" onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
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
