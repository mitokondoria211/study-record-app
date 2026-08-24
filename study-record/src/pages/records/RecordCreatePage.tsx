import { toast } from "sonner";
import { useCreateRecord } from "../../features/record/hooks/useRecord";
import RecordForm from "../../components/record/RecordForm";
import type { RecordInput } from "../../lib/validations/record";
const RecordCreatePage = () => {
  const createMutation = useCreateRecord();

  const onSubmit = async (data: RecordInput) => {
    await createMutation.mutateAsync(data, {
      onSuccess: () => {
        toast.success("登録に成功しました");
      },
      onError: (error) => {
        toast.error("登録に失敗しました");
        throw error;
      },
    });
  };
  return (
    <div>
      <div className="flex justify-center mt-4">
        <RecordForm title={"新規登録"} onSubmit={onSubmit} submitLabel="登録" />
      </div>
    </div>
  );
};

export default RecordCreatePage;
