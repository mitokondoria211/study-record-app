import { useParams } from "react-router";
import RecordForm from "../../components/record/RecordForm";
import type { RecordInput } from "../../lib/validations/record";
import {
  useDetailRecord,
  useUpdateRecord,
} from "../../features/record/hooks/useRecord";
import { toast } from "sonner";

const RecordUpdatePage = () => {
  const { recordId } = useParams();
  const { data: record, isPending, isError, error } = useDetailRecord(recordId);
  const updateMutation = useUpdateRecord();

  if (!recordId) return <p>IDがありません</p>;
  if (isPending) return <p>読み込み中...</p>;
  if (isError) return <p className="text-red-500">{error.message}</p>;
  if (!record) return <p>データが見つかりません</p>;

  const initialValues: RecordInput = {
    title: record.title,
    category: record.category,
    studyTime: record.studyTime,
    studyDate: record.studyDate,
    understanding: record.understanding,
    status: record.status,
    memo: record.memo,
  };

  const onSubmit = async (data: RecordInput) => {
    await updateMutation.mutateAsync(
      { id: recordId, data },
      {
        onSuccess: () => {
          toast.success("更新に成功しました");
        },

        onError: (error) => {
          toast.error("更新に失敗しました");
          throw error;
        },
      },
    );
  };
  return (
    <div className="flex justify-center mt-4">
      {isPending && <p>読み込み中...</p>}

      <RecordForm
        title="編集"
        initialValues={initialValues}
        onSubmit={onSubmit}
        submitLabel="更新"
      />
    </div>
  );
};

export default RecordUpdatePage;
