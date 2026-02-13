import { Tournament } from '../types';

export const tournaments: Tournament[] = [
  {
    id: '1',
    game: 'EA Sports FC',
    title: 'Elite FC Championship',
    date: '2026-02-20',
    prize: '50,000 FCFA',
    entryFee: '1,000 FCFA',
    status: 'upcoming',
    participants: 24,
    maxParticipants: 32,
    image: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800',
    formUrl: 'https://forms.google.com'
  },
  {
    id: '2',
    game: 'Call of Duty',
    title: 'Warzone Elite Battle',
    date: '2026-02-18',
    prize: '75,000 FCFA',
    entryFee: '1,500 FCFA',
    status: 'ongoing',
    participants: 48,
    maxParticipants: 64,
    image: 'https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg?auto=compress&cs=tinysrgb&w=800',
    formUrl: 'https://forms.google.com'
  },
  {
    id: '3',
    game: 'PUBG Mobile',
    title: 'PUBG Elite Squad',
    date: '2026-02-25',
    prize: '100,000 FCFA',
    entryFee: '2,000 FCFA',
    status: 'upcoming',
    participants: 16,
    maxParticipants: 48,
    image: 'https://images.pexels.com/photos/9072208/pexels-photo-9072208.jpeg?auto=compress&cs=tinysrgb&w=800',
    formUrl: 'https://forms.google.com'
  },
  {
    id: '4',
    game: 'eFootball',
    title: 'eFootball Pro League',
    date: '2026-02-22',
    prize: '40,000 FCFA',
    entryFee: '800 FCFA',
    status: 'upcoming',
    participants: 12,
    maxParticipants: 24,
    image: 'https://images.pexels.com/photos/163452/basketball-dunk-blue-game-163452.jpeg?auto=compress&cs=tinysrgb&w=800',
    formUrl: 'https://forms.google.com'
  }
];
