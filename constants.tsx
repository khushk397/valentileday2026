
import { Question, GalleryItem } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Who is the absolute 'Boss' in this relationship? 👑",
    options: ["Obviously You", "Me", "My Mom"],
    correctIndex: 1
  },
  {
    id: 2,
    text: "What fights a lot in this relationship? 🥊",
    options: ["Always You", "No One", "Me"],
    correctIndex: 1
  },
  {
    id: 3,
    text: "Where do I plan to spend the rest of my life? ❤️",
    options: ["Paris", "In Your Heart", "On Mars"],
    correctIndex: 1
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, image: "https://picsum.photos/400/500?random=1", caption: "Sweet Hello" },
  { id: 2, image: "https://picsum.photos/400/500?random=2", caption: "True Smile" },
  { id: 3, image: "https://picsum.photos/400/500?random=3", caption: "Perfect Day" },
  { id: 4, image: "https://picsum.photos/400/500?random=4", caption: "Only Us" },
  { id: 5, image: "https://picsum.photos/400/500?random=5", caption: "My Home" },
  { id: 6, image: "https://picsum.photos/400/500?random=6", caption: "Forever Us" }
];
