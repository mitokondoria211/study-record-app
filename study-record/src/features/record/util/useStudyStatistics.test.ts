import { describe, expect, test } from "vitest";

import {
  calculateAverageUnderstanding,
  calculateCategoryTotals,
  calculateCurrentMonthTotalMinutes,
} from "./useStudyStatistics";
import type { StudyRecord } from "../../../lib/validations/record";

describe("calculateAverageUnderstanding", () => {
  test("理解度の平均を計算できる", () => {
    const records: StudyRecord[] = [
      {
        id: "1",
        title: "React",
        category: "react",
        studyTime: 60,
        studyDate: "2026-08-01",
        understanding: 3,
        memo: "",
        status: "STUDY",
      },
      {
        id: "2",
        title: "TypeScript",
        category: "typescript",
        studyTime: 30,
        studyDate: "2026-08-02",
        understanding: 5,
        memo: "",
        status: "DONE",
      },
    ];

    const result = calculateAverageUnderstanding(records);

    expect(result).toBe(4);
  });

  test("学習記録が0件の場合はnullを返す", () => {
    const result = calculateAverageUnderstanding([]);

    expect(result).toBeNull();
  });
});
describe("calculateTotalMinutes", () => {
  test("今月勉強時間(分)の合計を計算できる", () => {
    const records: StudyRecord[] = [
      {
        id: "1",
        title: "React",
        category: "react",
        studyTime: 60,
        studyDate: "2026-08-01",
        understanding: 3,
        memo: "",
        status: "STUDY",
      },
      {
        id: "2",
        title: "TypeScript",
        category: "typescript",
        studyTime: 30,
        studyDate: "2026-08-02",
        understanding: 5,
        memo: "",
        status: "DONE",
      },
    ];

    const result = calculateCurrentMonthTotalMinutes(
      records,
      new Date(2026, 7, 15),
    );

    expect(result).toBe(90);
  });
  test("今月勉強時間(分)でないものは合計しない", () => {
    const records: StudyRecord[] = [
      {
        id: "1",
        title: "React",
        category: "react",
        studyTime: 60,
        studyDate: "2025-08-01",
        understanding: 3,
        memo: "",
        status: "STUDY",
      },
      {
        id: "2",
        title: "TypeScript",
        category: "typescript",
        studyTime: 30,
        studyDate: "2026-08-02",
        understanding: 5,
        memo: "",
        status: "DONE",
      },
    ];

    const result = calculateCurrentMonthTotalMinutes(
      records,
      new Date(2026, 7, 15),
    );

    expect(result).toBe(30);
  });
  test("今年ではないが今月の勉強時間(分)は合計しない", () => {
    const records: StudyRecord[] = [
      {
        id: "1",
        title: "React",
        category: "react",
        studyTime: 60,
        studyDate: "2026-07-01",
        understanding: 3,
        memo: "",
        status: "STUDY",
      },
      {
        id: "2",
        title: "TypeScript",
        category: "typescript",
        studyTime: 30,
        studyDate: "2026-08-02",
        understanding: 5,
        memo: "",
        status: "DONE",
      },
    ];

    const result = calculateCurrentMonthTotalMinutes(
      records,
      new Date(2026, 7, 15),
    );

    expect(result).toBe(30);
  });
});

describe("calculateCategoryTotals", () => {
  test("カテゴリーごとの勉強時間の合計を計算できる", () => {
    const records: StudyRecord[] = [
      {
        id: "1",
        title: "React",
        category: "react",
        studyTime: 60,
        studyDate: "2026-08-01",
        understanding: 3,
        memo: "",
        status: "STUDY",
      },
      {
        id: "2",
        title: "TypeScript",
        category: "typescript",
        studyTime: 30,
        studyDate: "2026-08-02",
        understanding: 5,
        memo: "",
        status: "DONE",
      },
      {
        id: "3",
        title: "TypeScriptテスト",
        category: "typescript",
        studyTime: 40,
        studyDate: "2026-08-02",
        understanding: 5,
        memo: "",
        status: "DONE",
      },
    ];

    const result = calculateCategoryTotals(records);

    expect(result).toEqual({ react: 60, typescript: 70 });
  });

  test("学習記録が0件の場合はnullを返す", () => {
    const result = calculateCategoryTotals([]);

    expect(result).toBeNull();
  });
});
