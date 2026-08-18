import { PencilIcon } from "lucide-react";
import type { StudyRecord } from "../../types/record";
import { Button } from "../ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

import {
  categoryLabels,
  recordStatusLabels,
} from "../../lib/validations/record";
import { useNavigate } from "react-router";
import DeleteDialog from "../DeleteDialog";
import { toast } from "sonner";
import { useDeleteRecord } from "../../features/records/hooks/useRecord";

type RecordCardProps = {
  record: StudyRecord;
  showActions: boolean;
  isNavigable?: boolean;
};

const RecordCard = ({
  record,
  showActions,
  isNavigable = true,
}: RecordCardProps) => {
  const navigate = useNavigate();
  const deleteMutation = useDeleteRecord();
  const handleDelete = () => {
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
      className="w-sm"
      onClick={() => {
        if (!isNavigable) return;
        navigate(`/records/${record.id}`);
      }}
    >
      <CardHeader>
        <CardTitle>{record.title}</CardTitle>
        <CardAction className="flex gap-2">
          {showActions && (
            <>
              <Button
                variant="outline"
                size="icon"
                aria-label="学習記録を編集"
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
