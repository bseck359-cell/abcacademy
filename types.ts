
export interface Player {
  id: string;
  name: string;
  age: number;
  position: string;
  photo: string;
  joinedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string;
}
