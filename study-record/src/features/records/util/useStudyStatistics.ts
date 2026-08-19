import type { Category } from "../../../lib/validations/record";
import type { StudyRecord } from "../../../types/record";

//直近1カ月の学習時間の合計を計算する関数
export const calculateCurrentMonthTotalMinutes = (
  records: StudyRecord[],
  currentDate = new Date(),
) => {
  const total = records
    .filter((record) => {
      const date = new Date(record.studyDate);
      return (
        date.getFullYear() === currentDate.getFullYear() &&
        date.getMonth() === currentDate.getMonth()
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

export const StudyStatistics = (records: StudyRecord[]) => {
  const totalMinutes = calculateCurrentMonthTotalMinutes(records);
  const averageUnderstanding = calculateAverageUnderstanding(records);
  const categoryTotals = calculateCategoryTotals(records);

  return {
    totalMinutes,
    averageUnderstanding,
    categoryTotals,
  };
};
