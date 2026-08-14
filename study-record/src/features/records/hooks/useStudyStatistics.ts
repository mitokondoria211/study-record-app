import type { Category } from "../../../lib/validations/record";
import type { StudyRecord } from "../../../types/record";

export const calculateTotalMinutes = (records: StudyRecord[]) => {
  const total = records
    .filter((record) => {
      const date = new Date(record.studyDate);
      return (
        date.getFullYear() === new Date().getFullYear() &&
        date.getMonth() === new Date().getMonth()
      );
    })
    .map((record) => record.studyTime)
    .reduce((sum, num) => sum + num, 0);

  return total;
};
export const calculateAverageUnderstanding = (records: StudyRecord[]) => {
  const total = records
    .map((record) => record.understanding)
    .reduce((sum, num) => sum + num, 0);

  const average = total / records.length;
  return average;
};
export const calculateCategoryTotals = (records: StudyRecord[]) => {
  const categories: Record<string, number> = records.reduce(
    (acc, record) => {
      acc[record.category] = (acc[record.category] ?? 0) + record.studyTime;
      return acc;
    },
    {} as Partial<Record<Category, number>>,
  );
  return categories;
};

export const useStudyStatistics = (records: StudyRecord[]) => {
  const totalMinutes = calculateTotalMinutes(records);
  const averageUnderstanding = calculateAverageUnderstanding(records);
  const categoryTotals = calculateCategoryTotals(records);

  return {
    totalMinutes,
    averageUnderstanding,
    categoryTotals,
  };
};
