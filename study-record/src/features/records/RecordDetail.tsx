import RecordCard from "../../components/record/RecordCard";
import { useDetailRecord } from "./hooks/useRecord";
import { useParams } from "react-router";
const RecordDetailPage = () => {
  const { recordId } = useParams();
  const { data: record, isPending, isError, error } = useDetailRecord(recordId);
  if (!recordId) return <p>IDがありません</p>;

  return (
    <div className="flex flex-col justify-center gap-4 mt-4">
      {isPending && <p>読み込み中...</p>}
      {isError && <p className="text-red-500">{error.message}</p>}
      <h2>{record?.title}の詳細</h2>
      {record && (
        <RecordCard record={record} showActions isNavigable={false} />
      )}
    </div>
  );
};

export default RecordDetailPage;
