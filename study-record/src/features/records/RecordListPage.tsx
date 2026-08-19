import { useRecords } from "./hooks/useRecord";
import RecordCard from "../../components/record/RecordCard";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../components/ui/input-group";
import { Search } from "lucide-react";
import React, { useState } from "react";
import type { RecordSearchParams } from "../../types/record";
import { useDebounce } from "../hooks/useDebounce";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { categoryItems, type Category } from "../../lib/validations/record";
import { Label } from "../../components/ui/label";

const statusItems = [
  // { label: "ステータスを入力してください", value: null },
  { label: "勉強中", value: "STUDY" },
  { label: "完了", value: "DONE" },
  { label: "復習", value: "REVIEW" },
];
const sortItems = [
  // { label: "ステータスを入力してください", value: null },
  { label: "学習日でソート", value: "studyDate" },
  { label: "学習時間ソート", value: "studyTime" },
];

const RecordListPage = () => {
  const [title, setTitle] = useState("");
  const debouncedTitle = useDebounce(title, 500);
  const [searchParams, setSearchParams] = useState<RecordSearchParams>({
    title: "",
  });

  const {
    data: records,
    isPending,
    isError,
    error,
  } = useRecords({ ...searchParams, title: debouncedTitle });
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleCategorySelectChange = (value: Category | null) => {
    if (!value) return;
    setSearchParams((prev) => ({
      ...prev,
      category: value,
    }));
  };
  const handleStatusSelectChange = (
    value: "STUDY" | "DONE" | "REVIEW" | null,
  ) => {
    if (!value) return;
    setSearchParams((prev) => ({
      ...prev,
      status: value,
    }));
  };
  const handleSortSelectChange = (value: "studyDate" | "studyTime" | null) => {
    if (!value) return;
    setSearchParams((prev) => ({
      ...prev,
      sort: value,
    }));
  };

  return (
    <div className="flex flex-col p-4">
      <h2 className="text-xl font-bold py-4">学習記録一覧</h2>
      {/* <Button onClick={handleClick}>押す</Button> */}
      <div className="flex flex-wrap gap-2 my-4">
        <InputGroup className="max-w-xs">
          <InputGroupInput
            placeholder="タイトル検索..."
            onChange={handleInputChange}
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            {records?.length} 件
          </InputGroupAddon>
        </InputGroup>

        <Label>カテゴリー</Label>
        <Select
          items={categoryItems}
          onValueChange={handleCategorySelectChange}
        >
          <SelectTrigger className="w-full max-w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>カテゴリー</SelectLabel>
              {categoryItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Label>ステータス</Label>
        <Select items={statusItems} onValueChange={handleStatusSelectChange}>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>ステータス</SelectLabel>
              {statusItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Label>並び替え</Label>
        <Select items={sortItems} onValueChange={handleSortSelectChange}>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>並び替え</SelectLabel>
              {sortItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap gap-6 items-center">
        {isPending && <p>読み込み中...</p>}
        {isError && <p className="text-red-500">{error.message}</p>}
        {records?.length === 0 && <div>データなし</div>}
        {records?.map((record) => (
          <RecordCard key={record.id} record={record} isEdit={true} />
        ))}
      </div>
    </div>
  );
};

export default RecordListPage;
