import type { Category } from "../../../lib/validations/record";
import type { StudyRecord } from "../../../types/record";

//直近1カ月の学習時間の合計を計算する関数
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

//学習記録の理解度の平均を計算する関数
export const calculateAverageUnderstanding = (
  records: StudyRecord[],
): number | null => {
  if (records.length === 0) return null;

  const total = records
    .map((record) => record.understanding)
    .reduce((sum, num) => sum + num, 0);

  const average = total / records.length;
  return average;
};

//学習記録のカテゴリーごとの合計を計算する関数
export const calculateCategoryTotals = (records: StudyRecord[]) => {
  if (records.length === 0) return null;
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
