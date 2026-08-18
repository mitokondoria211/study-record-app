import { toast } from "sonner";

import RecordForm from "./components/RecordForm";
import { useCreateRecord } from "./hooks/useRecord";
import type { RecordInput } from "../../lib/validations/record";

const RecordCreatePage = () => {
  const createMutation = useCreateRecord();

  const handleSubmit = async (data: RecordInput) => {
    try {
      await createMutation.mutateAsync(data);
      toast.success("登録に成功しました");
    } catch (error) {
      toast.error("登録に失敗しました");
      throw error;
    }
  };

  return (
    <div className="flex justify-center mt-4">
      <RecordForm
        title="学習アプリ・新規登録"
        description="学習記録を登録してみましょう"
        onSubmit={handleSubmit}
        submitLabel="登録"
        resetAfterSubmit
      />
    </div>
  );
};

export default RecordCreatePage;
