import { useParams } from "react-router";
import RecordForm from "../../components/record/RecordForm";
import type { RecordInput } from "../../lib/validations/record";
import { useDetailRecord, useUpdateRecord } from "./hooks/useRecord";
import { toast } from "sonner";

const RecordUpdatePage = () => {
  const { recordId } = useParams();
  const { data: record, isPending, isError, error } = useDetailRecord(recordId);
  const updateMutation = useUpdateRecord();
  if (!record) return <div>記録が見つかりません</div>;
  const initialValues: RecordInput = {
    title: record.title,
    category: record.category,
    studyTime: record.studyTime,
    studyDate: record.studyDate,
    understanding: record.understanding,
    status: record.status,
    memo: record.memo,
  };
  // const {
  //   control,
  //   register,
  //   handleSubmit,
  //   reset,
  //   formState: { errors },
  // } = useForm<RecordInput>({
  //   resolver: zodResolver(recordSchema),
  //   values:
  //     record ?
  //       {
  //         title: record.title,
  //         category: record.category,
  //         studyTime: record.studyTime,
  //         studyDate: record.studyDate,
  //         understanding: record.understanding,
  //         status: record.status,
  //         memo: record.memo,
  //       }
  //     : {
  //         title: "",
  //         category: "java",
  //         studyTime: 0,
  //         studyDate: "",
  //         understanding: 1,
  //         status: "STUDY",
  //         memo: "",
  //       },
  // });

  if (!recordId) return <p>IDがありません</p>;

  const onSubmit = async (data: RecordInput) => {
    updateMutation.mutate(
      { id: recordId, data },
      {
        onSuccess: () => {
          toast.success("更新に成功しました");
        },

        onError: () => toast.error("更新に失敗しました"),
      },
    );
  };
  return (
    <div className="flex justify-center mt-4">
      {isPending && <p>読み込み中...</p>}
      {isError && <p className="text-red-500">{error.message}</p>}
      <RecordForm
        title="編集"
        initialValues={initialValues}
        onSubmit={onSubmit}
        submitLabel="更新"
      />
      {/* <Card className="w-full max-w-sm">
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
        </Card> */}
    </div>
  );
};

export default RecordUpdatePage;
