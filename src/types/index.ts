// types/index.ts
export interface Article {
  id: number;
  author: string;
  authorColor: string;
  publication: string | null;
  title: string;
  subtitle: string;
  date: string;
  views: string;
  claps: string;
  image: string;
}

export interface StaffPick {
  id: number;
  author: string;
  publication: string | null;
  title: string;
}

export interface Person {
  id: number;
  name: string;
  description: string;
  isFollowing: boolean;
}
