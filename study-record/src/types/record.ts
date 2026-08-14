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
  status?: string;
  sort?: string;
  order?: string;
};
