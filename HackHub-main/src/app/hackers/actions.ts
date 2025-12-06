'use server';

import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit, Timestamp, setDoc, doc } from 'firebase/firestore';
import { getDb } from '@/firebase/server';

// Types
export interface ServerPost {
    id?: string;
    author: {
        name: string;
        handle: string;
        avatar: string;
        iq: number;
        uid?: string;
    };
    content: string;
    timestamp: any;
    link?: string;
    likes: number;
    comments: number;
}

export interface ServerScore {
    id?: string;
    uid: string;
    name: string;
    avatar: string;
    score: number;
    timestamp: any;
}


export async function createPost(content: string, authorName: string = "Guest User") {
    try {
        const db = getDb();
        const postsRef = collection(db, 'posts');

        const newPost: ServerPost = {
            author: {
                name: authorName,
                handle: 'guest_user',
                avatar: '',
                iq: Math.floor(Math.random() * 50) + 100, // Mock IQ for guest
                uid: 'anon_' + Date.now()
            },
            content,
            timestamp: Timestamp.now(),
            likes: 0,
            comments: 0
        };

        await addDoc(postsRef, newPost);
        return { success: true };
    } catch (error: any) {
        console.error("Error creating post:", error);
        return { success: false, error: error.message || "Failed to create post" };
    }
}

export async function getPosts() {
    try {
        const db = getDb();
        const postsRef = collection(db, 'posts');
        const q = query(postsRef, orderBy('timestamp', 'desc'), limit(50));

        const snapshot = await getDocs(q);
        const posts = snapshot.docs.map(doc => {
            const data = doc.data() as ServerPost;
            return {
                ...data,
                id: doc.id,
                // Convert Firestore Timestamp to string for client
                timestamp: data.timestamp?.toDate ? getRelativeTime(data.timestamp.toDate()) : 'Just now'
            };
        });

        return { success: true, data: posts };
    } catch (error) {
        console.error("Error fetching posts:", error);
        return { success: false, data: [] };
    }
}

export async function saveGameScore(score: number, playerName: string = "Guest Hacker") {
    try {
        const db = getDb();
        const scoresRef = collection(db, 'game_scores');

        const newScore: ServerScore = {
            uid: 'anon_' + Date.now(),
            name: playerName,
            avatar: '',
            score,
            timestamp: Timestamp.now()
        };

        await addDoc(scoresRef, newScore);
        return { success: true };
    } catch (error) {
        console.error("Error saving score:", error);
        return { success: false, error: "Failed to save score" };
    }
}

export async function getLeaderboard() {
    try {
        const db = getDb();
        const scoresRef = collection(db, 'game_scores');
        const q = query(scoresRef, orderBy('score', 'desc'), limit(10));

        const snapshot = await getDocs(q);
        const scores = snapshot.docs.map(doc => {
            const data = doc.data() as ServerScore;
            return {
                id: doc.id,
                name: data.name,
                score: data.score,
                avatar: data.avatar || ''
            };
        });

        return { success: true, data: scores };
    } catch (error) {
        console.error("Error fetching leaderboard:", error);
        return { success: false, data: [] };
    }
}

// Helper for relative time
function getRelativeTime(date: Date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    return `${Math.floor(diffInSeconds / 86400)}d`;
}
