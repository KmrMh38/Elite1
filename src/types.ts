export interface Tournament {
  id: string;
  game: string;
  title: string;
  date: string;
  prize: string;
  entryFee: string;
  status: 'ongoing' | 'upcoming' | 'completed';
  participants: number;
  maxParticipants: number;
  image: string;
  formUrl: string;
}

export type Page = 'home' | 'tournaments' | 'upload' | 'leaderboard' | 'rules' | 'contact' | 'sponsor';
