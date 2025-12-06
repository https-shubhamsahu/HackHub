import type { Competition, UserProfile, HackathonPost } from './types';

export const competitions: Competition[] = [
  {
    id: '1',
    title: 'AI Innovate 2024',
    domain: 'AI',
    deadline: new Date('2024-09-15T23:59:59Z'),
    registrationLink: '#',
    teamSize: '2-4 Members',
    summary: 'A premier hackathon for AI enthusiasts to build groundbreaking solutions.',
  },
  {
    id: '2',
    title: 'Web Dev Challenge',
    domain: 'Web',
    deadline: new Date('2024-08-30T23:59:59Z'),
    registrationLink: '#',
    teamSize: '1-3 Members',
    summary: 'Showcase your web development skills and create the next big thing on the web.',
  },
  {
    id: '3',
    title: 'IoT World Makers',
    domain: 'IoT',
    deadline: new Date('2024-10-01T23:59:59Z'),
    registrationLink: '#',
    teamSize: '3-5 Members',
    summary: 'Connect the physical and digital worlds with innovative IoT projects.',
  },
  {
    id: '4',
    title: 'RoboWars 2024',
    domain: 'Robotics',
    deadline: new Date('2024-09-20T23:59:59Z'),
    registrationLink: '#',
    teamSize: '2-4 Members',
    summary: 'Build, battle, and conquer in the ultimate robotics competition.',
  },
  {
    id: '5',
    title: 'Open Source Fest',
    domain: 'Open Source',
    deadline: new Date('2024-08-25T23:59:59Z'),
    registrationLink: '#',
    teamSize: 'Solo or Team',
    summary: 'Contribute to open source projects and make a difference in the community.',
  },
  {
    id: '6',
    title: 'CyberSec Showdown',
    domain: 'Cybersecurity',
    deadline: new Date('2024-10-10T23:59:59Z'),
    registrationLink: '#',
    teamSize: '2-3 Members',
    summary: 'Test your hacking skills and secure the digital frontier.',
  },
];

export const userProfiles: UserProfile[] = [
  {
    id: 'user1',
    name: 'Alex Johnson',
    college: 'Stanford University',
    branch: 'Computer Science',
    year: 3,
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Web Dev'],
    interests: ['AI Ethics', 'Generative Art', 'Startups'],
    role: 'coder',
    motivation: 'winning',
    profilePictureURL: 'https://picsum.photos/seed/user1/200/200',
  },
  {
    id: 'user2',
    name: 'Priya Singh',
    college: 'MIT',
    branch: 'Electrical Eng & CS',
    year: 4,
    skills: ['C++', 'Embedded Systems', 'IoT', 'Arduino'],
    interests: ['Hardware Startups', 'Robotics', 'Sustainable Tech'],
    role: 'coder',
    motivation: 'learning',
    profilePictureURL: 'https://picsum.photos/seed/user2/200/200',
  },
  {
    id: 'user3',
    name: 'Ben Carter',
    college: 'UC Berkeley',
    branch: 'Business Administration',
    year: 2,
    skills: ['Market Research', 'Pitching', 'Project Management'],
    interests: ['EdTech', 'FinTech', 'Venture Capital'],
    role: 'speaker',
    motivation: 'exploring',
    profilePictureURL: 'https://picsum.photos/seed/user3/200/200',
  },
  {
    id: 'user4',
    name: 'Chloe Lee',
    college: 'Carnegie Mellon',
    branch: 'Design',
    year: 3,
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'User Research'],
    interests: ['Accessible Design', 'Mobile Apps', 'Social Impact'],
    role: 'designer',
    motivation: 'learning',
    profilePictureURL: 'https://picsum.photos/seed/user4/200/200',
  },
  {
    id: 'user5',
    name: 'Ken Adams',
    college: 'Harvard',
    branch: 'I/O Psychology',
    year: 4,
    skills: ['Go', 'Rust', 'Docker', 'Kubernetes'],
    interests: ['Cloud Computing', 'Distributed Systems'],
    role: 'coder',
    motivation: 'winning',
    profilePictureURL: 'https://picsum.photos/seed/user5/200/200',
  },
];

export const hackathonPosts: HackathonPost[] = competitions.map((comp, index) => ({
  ...comp,
  upvotes: Math.floor(Math.random() * 200),
  downvotes: Math.floor(Math.random() * 30),
  interestedUserIds: userProfiles.slice(0, Math.floor(Math.random() * 5) + 1).map(u => u.id),
  authorId: 'admin',
}));


export const SKILLS_OPTIONS = ['Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Data Analysis', 'UI/UX Design', 'Figma', 'Graphic Design', 'Project Management', 'Public Speaking', 'Marketing', 'C++', 'Java', 'Go', 'Embedded Systems', 'IoT', 'Arduino', 'Web Dev', 'Mobile Dev', 'Rust', 'Docker', 'Kubernetes', 'Cloud Computing', 'Distributed Systems'];
export const INTERESTS_OPTIONS = ['AI Ethics', 'Generative Art', 'Startups', 'Hardware Startups', 'Robotics', 'Sustainable Tech', 'EdTech', 'FinTech', 'Venture Capital', 'Accessible Design', 'Mobile Apps', 'Social Impact', 'Open Source', 'Cybersecurity', 'Game Dev'];
export const ROLE_OPTIONS = ['coder', 'designer', 'idea', 'speaker'];
export const MOTIVATION_OPTIONS = ['learning', 'winning', 'exploring'];