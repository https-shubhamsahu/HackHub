import type { Event } from './types';

export const events: Event[] = [
  {
    id: 'event1',
    title: 'Intro to Gemini API',
    host: 'Google Developer Group',
    dateTime: new Date('2024-09-01T14:00:00Z'),
    mode: 'Online',
    domain: 'AI',
    description: 'Learn the fundamentals of the Gemini API and how to build generative AI applications.',
    registrationLink: '#',
    attendeeIds: ['user1', 'user3', 'user4'],
    authorId: 'admin'
  },
  {
    id: 'event2',
    title: 'Advanced React Patterns',
    host: 'Meta Coders',
    dateTime: new Date('2024-09-05T18:00:00Z'),
    mode: 'Online',
    domain: 'Web',
    description: 'Dive deep into advanced React concepts like hooks, context, and performance optimization.',
    registrationLink: '#',
    attendeeIds: ['user2', 'user5'],
    authorId: 'admin'
  },
  {
    id: 'event3',
    title: 'Hardware Hacking 101',
    host: 'Local Makerspace',
    dateTime: new Date('2024-09-10T10:00:00Z'),
    mode: 'Offline',
    domain: 'IoT',
    description: 'Get hands-on experience with Arduino and Raspberry Pi to build your first IoT device.',
    registrationLink: '#',
    attendeeIds: ['user2', 'user1', 'user5', 'user3', 'user4'],
    authorId: 'admin'
  },
];
