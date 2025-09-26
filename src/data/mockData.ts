import type { Article, Person, StaffPick } from "../types";

export const articlesData: Article[] = [
  {
    id: 1,
    author: "Language Lab",
    authorColor: "#ff6b6b",
    publication: "Boston",
    title:
      "How Knowledge of Languages Is More Valuable Than Ever on the Job Market",
    subtitle: "It's not a soft issue, but a marketing issue",
    date: "5d ago",
    views: "12k",
    claps: "42",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop",
  },
  {
    id: 2,
    author: "ThriftDive",
    authorColor: "#4ecdc4",
    publication: null,
    title: "Welcome To Dream-Driven Development Where Nothing Works",
    subtitle:
      "Half-baked diagrams, features that make no sense, Mikado architecture. You've seen it, you've lived it, and it has a name.",
    date: "4d ago",
    views: "709",
    claps: "16",
    image:
      "https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=300&h=200&fit=crop",
  },
  {
    id: 3,
    author: "Predict",
    authorColor: "#45b7d1",
    publication: "sweavy writes",
    title:
      "Future-Proof Careers in the Age of AI: What You Should Learn in 2026",
    subtitle:
      "What if I told you that by this time next year, you could land a job that pays over $100,000 — and it won't be threatened by AI?",
    date: "Jul 30",
    views: "37k",
    claps: "165",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop",
  },
  {
    id: 4,
    author: "Clean Computer",
    authorColor: "#96ceb4",
    publication: null,
    title: "10 Java Collections Tricks Only Seniors Know",
    subtitle:
      "If you've been coding in Java for a while, you probably use List, Set, and HashMap on a single day. But here's the thing: most",
    date: "3d ago",
    views: "50",
    claps: "5",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop",
  },
  {
    id: 5,
    author: "The Genevator",
    authorColor: "#feca57",
    publication: "Jan the AI Whisperer",
    title:
      "Want to see how insanely stupid AI really is? Ask ChatGPT to answer these riddles in just one word",
    subtitle:
      "Limiting output length reveals AI isn't intelligent — it's chatty",
    date: "3d ago",
    views: "2k",
    claps: "36",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop",
  },
];

export const staffPicks: StaffPick[] = [
  {
    id: 1,
    author: "Zulie @ Medium",
    publication: "The Medium Handbook",
    title:
      "How this first-time jet skier's trip to Medium led to explore ideas, repurpose content, and land clients",
  },
  {
    id: 2,
    author: "Bill Bowen MC PhD",
    publication: null,
    title:
      "From 'I Have To' to 'I Get To': How One Word Change Rewires Your Brain",
  },
  {
    id: 3,
    author: "Lin Nguyen",
    publication: null,
    title: "Golden Design Lessons from Tokyo Metro",
  },
];

export const recommendedTopics: string[] = [
  "Data Science",
  "React",
  "Coding",
  "Mental Health",
  "UX",
  "Python",
  "Productivity",
];

export const whoToFollow: Person[] = [
  {
    id: 1,
    name: "Dr. Derek Austin 🥳",
    description: "Associate Engineer | MS in Data Science from Harvard",
    isFollowing: false,
  },
  {
    id: 2,
    name: "ITNEXT",
    description:
      "ITNEXT is a platform for IT developers & software engineers to share knowledge, connect and build solutions.",
    isFollowing: false,
  },
  {
    id: 3,
    name: "Oliver Foster",
    description: "Fullstack professional in the Java programming.",
    isFollowing: false,
  },
];
