import {
  categoryItems,
  recordSchema,
  recordStatusItems,
  type RecordInput,
} from "../../lib/validations/record";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

type RecordFormProps = {
  title: string;
  initialValues?: RecordInput;
  onSubmit: (data: RecordInput) => Promise<void>;
  submitLabel: string;
  resetAfterSubmit?: boolean;
};

const items = [
  { label: "理解度を入力してください", value: null },
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
];

const RecordForm = ({
  title,
  initialValues,
  onSubmit,
  submitLabel,
  resetAfterSubmit = false,
}: RecordFormProps) => {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecordInput>({
    resolver: zodResolver(recordSchema),
    defaultValues: initialValues,
  });

  const handleValidSubmit = async (data: RecordInput) => {
    try {
      await onSubmit(data);
      if (resetAfterSubmit) reset();
    } catch {
      console.error("エラーが発生しました");
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={handleSubmit(handleValidSubmit)}>
        <CardHeader className="pb-4">
          <CardTitle>{title}</CardTitle>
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
                aria-invalid={!!errors.title}
                aria-describedby={errors.title ? "title-error" : undefined}
              />
              {errors.title && (
                <p role="alert" className="text-red-500 text-xs">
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
                        aria-describedby={
                          fieldState.error ? "category-error" : undefined
                        }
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
                      <p
                        id="category-error"
                        role="alert"
                        className="text-xs text-red-500"
                      >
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
                  {...register("studyTime", {
                    valueAsNumber: true,
                  })}
                  aria-invalid={!!errors.studyTime}
                  aria-describedby={
                    errors.studyTime ? "studyTime-error" : undefined
                  }
                />
                分
              </div>
              {errors.studyTime && (
                <p role="alert" className="text-red-500 text-xs">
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
                aria-invalid={!!errors.studyDate}
                aria-describedby={
                  errors.studyDate ? "studyDate-error" : undefined
                }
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
                        aria-describedby={
                          fieldState.error ? "understanding-error" : undefined
                        }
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
                      <p role="alert" className="text-xs text-red-500">
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="memo">メモ</Label>
              <Textarea
                id="memo"
                {...register("memo")}
                aria-invalid={!!errors.memo}
                aria-describedby={errors.memo ? "memo-error" : undefined}
              />
              {errors.memo && (
                <p role="alert" className="text-red-500 text-xs">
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
                      items={recordStatusItems}
                    >
                      <SelectTrigger
                        id="status"
                        aria-invalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.error ? "status-error" : undefined
                        }
                      >
                        <SelectValue placeholder="ステータスを選択" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup>
                          {recordStatusItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>

                    {fieldState.error && (
                      <p role="alert" className="text-xs text-red-500">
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
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {submitLabel}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default RecordForm;
