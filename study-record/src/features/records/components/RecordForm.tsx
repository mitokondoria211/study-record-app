import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Button } from "../../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { Textarea } from "../../../components/ui/textarea";
import {
  categoryItems,
  recordSchema,
  statusItems,
  type RecordInput,
} from "../../../lib/validations/record";

const understandingItems = [1, 2, 3, 4, 5].map((value) => ({
  label: String(value),
  value,
}));

type RecordFormProps = {
  title: string;
  description: string;
  initialValues?: RecordInput;
  onSubmit: (data: RecordInput) => Promise<void>;
  submitLabel: string;
  resetAfterSubmit?: boolean;
};

const RecordForm = ({
  title,
  description,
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
      // エラー表示は各ページ側で行い、入力内容はそのまま残す。
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={handleSubmit(handleValidSubmit)}>
        <CardHeader className="pb-4">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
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
                <p className="text-xs text-red-500">{errors.title.message}</p>
              )}
            </div>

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

            <div className="grid gap-2">
              <Label htmlFor="studyTime">勉強時間</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="studyTime"
                  type="number"
                  required
                  {...register("studyTime", { valueAsNumber: true })}
                />
                分
              </div>
              {errors.studyTime && (
                <p className="text-xs text-red-500">
                  {errors.studyTime.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="studyDate">学習日</Label>
              <Input id="studyDate" type="date" {...register("studyDate")} />
              {errors.studyDate && (
                <p className="text-xs text-red-500">
                  {errors.studyDate.message}
                </p>
              )}
            </div>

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
                    items={understandingItems}
                  >
                    <SelectTrigger
                      id="understanding"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="理解度を選択してください" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {understandingItems.map((item) => (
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

            <div className="grid gap-2">
              <Label htmlFor="memo">メモ</Label>
              <Textarea id="memo" {...register("memo")} />
              {errors.memo && (
                <p className="text-xs text-red-500">{errors.memo.message}</p>
              )}
            </div>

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
