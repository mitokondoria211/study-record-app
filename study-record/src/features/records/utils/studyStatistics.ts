import type { Category } from "../../../lib/validations/record";
import type { StudyRecord } from "../../../types/record";

export const calculateCurrentMonthStudyMinutes = (
  records: StudyRecord[],
  currentDate = new Date(),
): number =>
  records
    .filter((record) => {
      const studyDate = new Date(record.studyDate);
      return (
        studyDate.getFullYear() === currentDate.getFullYear() &&
        studyDate.getMonth() === currentDate.getMonth()
      );
    })
    .reduce((total, record) => total + record.studyTime, 0);

export const calculateAverageUnderstanding = (
  records: StudyRecord[],
): number | null => {
  if (records.length === 0) return null;

  const total = records.reduce(
    (sum, record) => sum + record.understanding,
    0,
  );
  return total / records.length;
};

export const calculateCategoryTotals = (
  records: StudyRecord[],
): Partial<Record<Category, number>> =>
  records.reduce<Partial<Record<Category, number>>>((totals, record) => {
    totals[record.category] =
      (totals[record.category] ?? 0) + record.studyTime;
    return totals;
  }, {});

export const calculateStudyStatistics = (
  records: StudyRecord[],
  currentDate = new Date(),
) => ({
  totalMinutes: calculateCurrentMonthStudyMinutes(records, currentDate),
  averageUnderstanding: calculateAverageUnderstanding(records),
  categoryTotals: calculateCategoryTotals(records),
});
