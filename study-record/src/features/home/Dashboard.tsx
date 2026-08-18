import RecordCard from "../../components/record/RecordCard";
import { categoryLabels, type Category } from "../../lib/validations/record";
import { useRecords } from "../records/hooks/useRecord";
import { calculateStudyStatistics } from "../records/utils/studyStatistics";

const Dashboard = () => {
  const { data: records, isPending, isError, error } = useRecords({});

  const statistics = calculateStudyStatistics(records ?? []);

  const topStudyCategory = (
    categories: Partial<Record<Category, number>>,
  ) => {
    const entries = Object.entries(categories) as [Category, number][];
    if (entries.length === 0) return null;

    const maxEntry = entries.reduce((max, current) => {
      return current[1] > max[1] ? current : max;
    });

    return {
      category: maxEntry[0] as Category,
      minutes: maxEntry[1],
    };
  };

  const recent3StudyRecord = () => {
    return records?.slice(0, 3);
  };

  const topCategory = topStudyCategory(statistics.categoryTotals);
  return (
    <div className="flex flex-col p-4">
      <h1 className="font-bold text-xl pb-4">ダッシュボード</h1>
      {isPending && <p>読み込み中...</p>}
      {isError && <p className="text-red-500">{error.message}</p>}
      {!isPending && records && (
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            <h2 className="border rounded-2xl p-4">
              今月の合計学習時間:{statistics.totalMinutes}分
            </h2>
            <h2 className="border rounded-2xl p-4">
              平均理解度:{statistics.averageUnderstanding?.toFixed(2) ?? "-"}
            </h2>
            <h2 className="border rounded-2xl p-4">
              最も勉強しているカテゴリー:
              {topCategory ? categoryLabels[topCategory.category] : "エラー"}
            </h2>
          </div>

          <h2>カテゴリー別の学習時間</h2>
          <div className="flex gap-2 ">
            {Object.keys(statistics.categoryTotals).length > 0 ?
              (Object.entries(statistics.categoryTotals) as [Category, number][]).map(([category, time]) => (
                <div key={category} className="border rounded-2xl p-4">
                  {categoryLabels[category]}:{time}分
                </div>
              ))
            : "データなし"}
          </div>

          <h2>最近の学習記録3件</h2>
          <div className="flex gap-4">
            {recent3StudyRecord()?.map((record) => (
              <RecordCard key={record.id} record={record} showActions={false} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
