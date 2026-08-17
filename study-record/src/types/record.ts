import type { Category } from "../lib/validations/record";

export type StudyRecord = {
  id: string;
  title: string;
  category: Category;
  studyTime: number;
  studyDate: string;
  understanding: 1 | 2 | 3 | 4 | 5;
  memo: string;
  status: "STUDY" | "DONE" | "REVIEW";
};

export type RecordSearchParams = {
  title?: string;
  category?: Category;
  status?: "STUDY" | "DONE" | "REVIEW";
  sort?: "studyDate" | "studyTime";
  order?: "asc" | "desc";
};

export const recordStatusLabels: Record<string, string> = {
  STUDY: "勉強中",
  DONE: "完了",
  REVIEW: "復習",
};
