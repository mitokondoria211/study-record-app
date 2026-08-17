import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Label } from "../../components/ui/label";
import { useDetailRecord, useUpdateRecord } from "./hooks/useRecord";
import { useParams } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  categoryItems,
  recordSchema,
  type RecordInput,
} from "../../lib/validations/record";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
const RecordUpdatePage = () => {
  const { recordId } = useParams();
  const { data: record, isPending, isError, error } = useDetailRecord(recordId);

  console.log(record);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RecordInput>({
    resolver: zodResolver(recordSchema),
    values:
      record ?
        {
          title: record.title,
          category: record.category,
          studyTime: record.studyTime,
          studyDate: record.studyDate,
          understanding: record.understanding,
          status: record.status,
          memo: record.memo,
        }
      : {
          title: "",
          category: "java",
          studyTime: 0,
          studyDate: "",
          understanding: 1,
          status: "STUDY",
          memo: "",
        },
  });

  const updateMutation = useUpdateRecord();

  if (!recordId) return <p>IDがありません</p>;

  const items = [
    { label: "理解度を入力してください", value: null },
    { label: "1", value: 1 },
    { label: "2", value: 2 },
    { label: "3", value: 3 },
    { label: "4", value: 4 },
    { label: "5", value: 5 },
  ];
  const statusItems = [
    { label: "ステータスを入力してください", value: null },
    { label: "勉強中", value: "STUDY" },
    { label: "完了", value: "DONE" },
    { label: "復習", value: "REVIEW" },
  ];

  const onSubmit = async (data: RecordInput) => {
    updateMutation.mutate(
      { id: recordId, data },
      {
        onSuccess: () => {
          toast.success("更新に成功しました");
          reset();
        },

        onError: () => toast.error("更新に失敗しました"),
      },
    );
  };
  return (
    <div>
      <div className="flex justify-center mt-4">
        {isPending && <p>読み込み中...</p>}
        {isError && <p className="text-red-500">{error.message}</p>}
        <Card className="w-full max-w-sm">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader className="pb-4">
              <CardTitle>学習アプリ・編集</CardTitle>
              <CardDescription>学習記録を登録してみましょう</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="title">タイトル</Label>
                  <Input
                    id="title"
                    type="text"
                    placeholder="タイトル"
                    {...register("title")}
                    required
                  />
                  {errors.title && (
                    <p className="text-red-500 text-xs">
                      {errors.title.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Controller
                    name="category"
                    control={control}
                    render={({ field, fieldState }) => (
                      <div className="space-y-2">
                        <Label htmlFor="category">カテゴリー</Label>

                        <Select
                          name={field.name}
                          value={field.value ?? null}
                          onValueChange={field.onChange}
                          items={categoryItems}
                        >
                          <SelectTrigger
                            id="category"
                            aria-invalid={fieldState.invalid}
                          >
                            <SelectValue placeholder="カテゴリー" />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectGroup>
                              {categoryItems.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>

                        {fieldState.error && (
                          <p className="text-xs text-red-500">
                            {fieldState.error.message}
                          </p>
                        )}
                      </div>
                    )}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="studyTime">勉強時間</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="studyTime"
                      type="number"
                      required
                      {...register("studyTime", {
                        valueAsNumber: true,
                      })}
                    />
                    分
                  </div>
                  {errors.studyTime && (
                    <p className="text-red-500 text-xs">
                      {errors.studyTime.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="studyDate">学習日</Label>
                  <Input
                    id="studyDate"
                    type="date"
                    {...register("studyDate")}
                  />
                  {errors.studyDate && (
                    <p className="text-red-500 text-xs">
                      {errors.studyDate.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Controller
                    name="understanding"
                    control={control}
                    render={({ field, fieldState }) => (
                      <div className="space-y-2">
                        <Label htmlFor="understanding">理解度</Label>

                        <Select
                          name={field.name}
                          value={field.value ?? null}
                          onValueChange={field.onChange}
                          items={items}
                        >
                          <SelectTrigger
                            id="understanding"
                            aria-invalid={fieldState.invalid}
                          >
                            <SelectValue placeholder="理解度を選択してください" />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectGroup>
                              {items.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>

                        {fieldState.error && (
                          <p className="text-xs text-red-500">
                            {fieldState.error.message}
                          </p>
                        )}
                      </div>
                    )}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="memo">メモ</Label>
                  <Textarea id="memo" {...register("memo")} />
                  {errors.memo && (
                    <p className="text-red-500 text-xs">
                      {errors.memo.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Controller
                    name="status"
                    control={control}
                    render={({ field, fieldState }) => (
                      <div className="space-y-2">
                        <Label htmlFor="status">ステータス</Label>

                        <Select
                          name={field.name}
                          value={field.value ?? null}
                          onValueChange={field.onChange}
                          items={statusItems}
                        >
                          <SelectTrigger
                            id="status"
                            aria-invalid={fieldState.invalid}
                          >
                            <SelectValue placeholder="ステータスを選択" />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectGroup>
                              {statusItems.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>

                        {fieldState.error && (
                          <p className="text-xs text-red-500">
                            {fieldState.error.message}
                          </p>
                        )}
                      </div>
                    )}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button type="submit" className="w-full">
                登録
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default RecordUpdatePage;
