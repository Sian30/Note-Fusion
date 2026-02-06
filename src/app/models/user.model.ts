// src/app/models/user.model.ts
export interface User {
  uid: string;
  email: string;
  displayName: string;
  groups: string[];
  createdAt: Date;
}

// src/app/models/note.model.ts
export interface Note {
  id?: string;
  userId: string;
  groupId: string;
  title: string;
  content: string;
  type: NoteType;
  imageUrl?: string;
  fileUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type NoteType = 'handwritten' | 'digital' | 'text';

// src/app/models/group.model.ts
export interface Group {
  id?: string;
  name: string;
  description: string;
  ownerId: string;
  members: GroupMember[];
  notes: string[];
  masterNote?: string;
  quizzes: string[];
  createdAt: Date;
}

export interface GroupMember {
  userId: string;
  email: string;
  role: 'admin' | 'member';
  joinedAt: Date;
}

// src/app/models/quiz.model.ts
export interface Quiz {
  id?: string;
  groupId: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  createdAt: Date;
  attempts: QuizAttempt[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizAttempt {
  userId: string;
  score: number;
  answers: number[];
  completedAt: Date;
}