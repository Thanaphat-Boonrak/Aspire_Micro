export type Question = {
  id: string;
  title: string;
  content: string;
  askerId: string;
  askerDisplayName: string;
  createdAt: string;
  updatedAt?: string;
  viewCount: number;
  tagSlugs: string[];
  votes: number;
  hasAcceptedAnswer: boolean;
  answerCount: number;
  answers: Answer[];
};

export type Answer = {
  id: string;
  content: string;
  userId: string;
  userDisplayName: string;
  createdAt: string;
  updatedAt: string;
  accepted: boolean;
  questionId: string;
};
export interface Tag {
  id: string;
  name: string;
  slug: string;
  description: string;
}
