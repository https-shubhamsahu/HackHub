# **App Name**: HackHub

## Core Features:

- User Authentication: Secure user sign-in and sign-up using Firebase Authentication (email or Google).
- Profile Management: Create and manage user profiles with fields for name, college, branch, year, skills, interests, role, motivation, and profile picture, stored in Firestore.
- Competition Aggregator: Aggregate hackathon and competition data from Unstop.com, Devpost.com, and Hackerearth.com using n8n and the Firebase REST API, and store them in a Firestore collection.
- Competition Discovery: Display hackathons and competitions in a searchable list with filter options and links to the official pages.
- Teammate Matching: Match students with potential teammates based on shared skills, interests, and complementary roles.
- Intelligent Teammate Finder: Utilize a tool using AI model to suggest potential teammates using student's own information to determine top matches based on skill, interests and goals.
- Matchmaking and Communication: Facilitate communication between matched teammates with a 'Start Chat' button that links to WhatsApp or an in-app chat. Match data will be stored in Firestore

## Style Guidelines:

- Primary color: Saturated orange (#E25822), similar to the accent color in the reference website to convey the energy and excitement of innovation.
- Background color: Dark gray (#212121) to create contrast and highlight the competition content and user profiles.
- Accent color: Bright, pale orange (#FFB347), approximately 30 degrees 'left' on the color wheel from the primary, for interactive elements.
- Body and headline font: 'Space Grotesk' for headlines and 'Inter' for body. Note: currently only Google Fonts are supported.
- Use clean, geometric icons to represent skills, interests, and competition categories.
- Dark mode aesthetic with clear, sectioned layouts. Prominent search bar on the Competitions page, inspired by the design you like.
- Smooth transitions and loading animations. Suble fading animations on cards