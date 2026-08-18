import { useParams } from "react-router";
import { toast } from "sonner";

import type { RecordInput } from "../../lib/validations/record";
import RecordForm from "./components/RecordForm";
import { useDetailRecord, useUpdateRecord } from "./hooks/useRecord";

const RecordEditPage = () => {
  const { recordId } = useParams();
  const { data: record, isPending, isError, error } = useDetailRecord(recordId);
  const updateMutation = useUpdateRecord();

  if (!recordId) return <p>IDがありません</p>;
  if (isPending) return <p>読み込み中...</p>;
  if (isError) return <p className="text-red-500">{error.message}</p>;
  if (!record) return <p>学習記録が見つかりません</p>;

  const initialValues: RecordInput = {
    title: record.title,
    category: record.category,
    studyTime: record.studyTime,
    studyDate: record.studyDate,
    understanding: record.understanding,
    memo: record.memo,
    status: record.status,
  };

  const handleSubmit = async (data: RecordInput) => {
    try {
      await updateMutation.mutateAsync({ id: recordId, data });
      toast.success("更新に成功しました");
    } catch (error) {
      toast.error("更新に失敗しました");
      throw error;
    }
  };

  return (
    <div className="flex justify-center mt-4">
      <RecordForm
        title="学習アプリ・編集"
        description="学習記録を編集しましょう"
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitLabel="更新"
      />
    </div>
  );
};

export default RecordEditPage;
