import { z } from "zod";

const categoryValues = [
  "java",
  "typescript",
  "react",
  "spring-boot",
  "database",
] as const;

export const categorySchema = z.enum(categoryValues);

export type Category = z.infer<typeof categorySchema>;

export const categoryLabels: Record<Category, string> = {
  java: "Java",
  typescript: "TypeScript",
  react: "React",
  "spring-boot": "Spring Boot",
  database: "データベース",
};


export const categoryItems = categoryValues.map((value) => ({
  value,
  label: categoryLabels[value],
}));

export const statusValues = ["STUDY", "DONE", "REVIEW"] as const;

export const statusSchema = z.enum(statusValues);

export type RecordStatus = z.infer<typeof statusSchema>;

export const recordStatusLabels: Record<RecordStatus, string> = {
  STUDY: "勉強中",
  DONE: "完了",
  REVIEW: "復習",
};

export const statusItems = statusValues.map((value) => ({
  value,
  label: recordStatusLabels[value],
}));

export const recordSchema = z.object({
  title: z
    .string()
    .min(1, "タイトルを入力してください")
    .max(50, "タイトルは1~50文字以内で入力してください"),
  category: categorySchema,
  studyTime: z
    .number()
    .min(1, "勉強時間を入力してください")
    .max(600, "勉強時間は1~600分以内にしてください"),
  studyDate: z.string().min(1, "学習日を入力してください"),

  understanding: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
  ]),

  memo: z.string().max(500, "メモは500字以内にしてください"),

  status: statusSchema,
});

export type RecordInput = z.infer<typeof recordSchema>;
