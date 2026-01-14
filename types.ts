
export interface Slide {
  id: number;
  title: string;
  summary: string;
  technicalContent: string;
  icon: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export enum AppState {
  INTRO = 'INTRO',
  LEARNING = 'LEARNING',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS'
}
