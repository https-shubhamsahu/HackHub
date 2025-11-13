

export interface Competition {
  id: string;
  title: string;
  domain: string;
  deadline: Date;
  registrationLink: string;
  teamSize: string;
  summary: string;
}

export interface UserProfile {
  id: string;
  name: string;
  college: string;
  branch: string;
  year: number;
  skills: string[];
  interests: string[];
  role: string;
  motivation: string;
  profilePictureURL: string;
}

export interface TeammateSuggestion {
  userId: string;
  name: string;
  description: string;
  matchScore: number;
  profilePictureUrl: string;
  skills: string[];
}

// New type for the hackathon posts
export interface HackathonPost {
    id: string;
    title: string;
    domain: string;
    summary: string;
    teamSize: string;
    deadline: any; // Stored as Timestamp in Firestore
    registrationLink: string;
    upvotes: number;
    downvotes: number;
    interestedUserIds: string[];
    authorId: string;
}

// New type for events and workshops
export interface Event {
    id: string;
    title: string;
    host: string;
    dateTime: any; // Stored as Timestamp in Firestore
    mode: 'Online' | 'Offline';
    domain: string;
    description: string;
    registrationLink: string;
    attendeeIds: string[];
    authorId: string;
}

// New type for chat messages
export interface ChatMessage {
    id: string;
    text: string;
    senderId: string;
    timestamp: any; // Stored as Timestamp in Firestore
}

// New type for Teammate Search submissions
export interface TeammateSearch {
    id: string;
    userId: string; // ID of the user who made the search
    searchData: {
      name: string;
      college: string;
      branch: string;
      year: number;
      skills: string[];
      interests: string[];
      role: string;
      motivation: string;
    };
    createdAt: any; // Stored as Timestamp in Firestore
}

// TSEC-specific competition post
export interface TSECPost {
    id: string;
    title: string;
    description: string;
    domain: string;
    deadline: any; // Timestamp
    registrationLink: string;
    teamSize: string;
    organizer: string;
    location?: string; // For TSEC-specific events
    isTSECOnly: boolean; // True if only for TSEC students
    requirements?: string[];
    prizes?: string[];
    imageUrl?: string;
    createdAt: any; // Timestamp
    updatedAt: any; // Timestamp
    authorId: string; // Admin who posted
    status: 'active' | 'completed' | 'cancelled';
    interestedUserIds: string[];
    upvotes: number;
    downvotes: number;
}

// Scraped competition from Devfolio
export interface ScrapedCompetition {
    id: string;
    title: string;
    description: string;
    domain: string;
    deadline: any; // Timestamp
    registrationLink: string;
    teamSize?: string;
    organizer: string;
    prizes?: string[];
    imageUrl?: string;
    sourceUrl: string; // Original Devfolio URL
    scrapedAt: any; // Timestamp
    approvalStatus: 'pending' | 'approved' | 'rejected';
    approvedBy?: string; // Admin email
    approvedAt?: any; // Timestamp
    rejectionReason?: string;
    editedFields?: string[]; // Track which fields admin edited
}

// Competition recommendation for users
export interface CompetitionRecommendation {
    competitionId: string;
    userId: string;
    matchScore: number; // 0-100 based on skills/interests
    reason: string; // AI-generated explanation
    generatedAt: any; // Timestamp
}

// Analytics for admin dashboard
export interface SiteAnalytics {
    date: string; // YYYY-MM-DD
    totalUsers: number;
    activeUsers: number;
    newSignups: number;
    postsCreated: number;
    teammateSearches: number;
    chatMessages: number;
    competitionInterest: number;
}
