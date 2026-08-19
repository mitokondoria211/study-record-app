import { toast } from "sonner";
import { useCreateRecord } from "./hooks/useRecord";
import RecordForm from "../../components/record/RecordForm";
import type { RecordInput } from "../../lib/validations/record";
const RecordCreatePage = () => {
  const createMutation = useCreateRecord();

  const onSubmit = async (data: RecordInput) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        toast.success("登録に成功しました");
      },
      onError: () => {
        toast.error("登録に失敗しました");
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
