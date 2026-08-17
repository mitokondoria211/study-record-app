import { PencilIcon } from "lucide-react";
import {
  recordStatusLabels,
  type StudyRecord as StudyRecord,
} from "../../types/record";
import { Button } from "../ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { categoryLabels } from "../../lib/validations/record";
import { useNavigate } from "react-router";
import DeleteDialog from "../DeleteDialog";
import { toast } from "sonner";
import { useDeleteRecord } from "../../features/records/hooks/useRecord";

type RecordCardProps = {
  record: StudyRecord;
  isEdit: boolean;
  isClick?: boolean;
};

const RecordCard = ({ record, isEdit, isClick = true }: RecordCardProps) => {
  const navigate = useNavigate();
  const deleteMutation = useDeleteRecord();
  const handleDelete = async () => {
    deleteMutation.mutate(record.id, {
      onSuccess: () => {
        toast.success("削除が成功しました");
        navigate(`/records`);
      },
      onError: () => toast.error("削除に失敗しました"),
    });
  };
  return (
    <Card
      key={record.id}
      className="w-sm"
      onClick={() => {
        if (!isClick) return;
        navigate(`/records/${record.id}`);
      }}
    >
      <CardHeader>
        <CardTitle>{record.title}</CardTitle>
        <CardAction className="flex gap-2">
          {isEdit && (
            <>
              <Button
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/records/${record.id}/edit`);
                }}
              >
                <PencilIcon />
              </Button>
              <DeleteDialog onDelete={handleDelete} />
            </>
          )}
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>カテゴリー:{categoryLabels[record.category]}</p>
        <p>勉強時間:{record.studyTime}分</p>
        <p>理解度:{record.understanding}</p>
        <p>メモ：{record.memo}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <p>学習日:{record.studyDate}</p>
        <p>ステータス:{recordStatusLabels[record.status]}</p>
      </CardFooter>
    </Card>
  );
};

export default RecordCard;
