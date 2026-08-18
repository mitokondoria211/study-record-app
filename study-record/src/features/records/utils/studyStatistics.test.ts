import { describe, expect, test } from "vitest";

import type { StudyRecord } from "../../../types/record";
import {
  calculateAverageUnderstanding,
  calculateCategoryTotals,
  calculateCurrentMonthStudyMinutes,
} from "./studyStatistics";

const currentDate = new Date("2026-08-17");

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

    expect(calculateAverageUnderstanding(records)).toBe(4);
  });

  test("学習記録が0件の場合はnullを返す", () => {
    expect(calculateAverageUnderstanding([])).toBeNull();
  });
});

describe("calculateCurrentMonthStudyMinutes", () => {
  test("今月の勉強時間（分）の合計を計算できる", () => {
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

    expect(calculateCurrentMonthStudyMinutes(records, currentDate)).toBe(90);
  });

  test("今月ではない学習時間は合計しない", () => {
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

    expect(calculateCurrentMonthStudyMinutes(records, currentDate)).toBe(30);
  });

  test("年が異なる同じ月の学習時間は合計しない", () => {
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

    expect(calculateCurrentMonthStudyMinutes(records, currentDate)).toBe(30);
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

    expect(calculateCategoryTotals(records)).toEqual({
      react: 60,
      typescript: 70,
    });
  });

  test("学習記録が0件の場合は空のオブジェクトを返す", () => {
    expect(calculateCategoryTotals([])).toEqual({});
  });
});
