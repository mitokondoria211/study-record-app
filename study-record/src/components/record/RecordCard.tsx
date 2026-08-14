import { PencilIcon } from "lucide-react";
import type { StudyRecord as StudyRecord } from "../../types/record";
import { Button } from "../ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { categoryStringLabels } from "../../lib/validations/record";
import { useNavigate } from "react-router";
import DeleteDialog from "../DeleteDialog";
import { deleteById } from "../../features/api/recordApi";
import { toast } from "sonner";

type RecordCardProps = {
  record: StudyRecord;
  isEdit: boolean;
  isClick?: boolean;
};

const recordStatus: Record<string, string> = {
  completed: "完了",
  reviewing: "復習",
  DONE: "完了",
  REVIEW: "復習",
  COMPLETE: "完了",
  STUDY: "勉強",
};

const RecordCard = ({ record, isEdit, isClick = true }: RecordCardProps) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await deleteById(record.id);
      toast.success("削除が成功しました");
      navigate(`/records`);
    } catch {
      toast.error("削除に失敗しました");
    }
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
        <p>カテゴリー:{categoryStringLabels[record.category]}</p>
        <p>勉強時間:{record.studyTime}分</p>
        <p>理解度:{record.understanding}</p>
        <p>メモ：{record.memo}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <p>学習日:{record.studyDate}</p>
        <p>ステータス:{recordStatus[record.status]}</p>
      </CardFooter>
    </Card>
  );
};

export default RecordCard;
