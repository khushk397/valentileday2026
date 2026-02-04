
export enum AppStep {
  INTRO = 'INTRO',
  THINK_AGAIN = 'THINK_AGAIN',
  ARE_YOU_SURE = 'ARE_YOU_SURE',
  SEE_THIS = 'SEE_THIS',
  CELEBRATION = 'CELEBRATION',
  GIFTS_MENU = 'GIFTS_MENU',
  QUIZ = 'QUIZ',
  LETTER = 'LETTER',
  GALLERY = 'GALLERY',
  FINAL = 'FINAL'
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface GalleryItem {
  id: number;
  image: string;
  caption: string;
}
