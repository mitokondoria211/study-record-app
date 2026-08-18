import type {
  Category,
  RecordStatus,
} from "../lib/validations/record";

export type StudyRecord = {
  id: string;
  title: string;
  category: Category;
  studyTime: number;
  studyDate: string;
  understanding: 1 | 2 | 3 | 4 | 5;
  memo: string;
  status: RecordStatus;
};

export type RecordSearchParams = {
  title?: string;
  category?: Category;
  status?: RecordStatus;
  sort?: "studyDate" | "studyTime";
  order?: "asc" | "desc";
};
