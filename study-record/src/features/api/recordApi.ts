import type { RecordInput } from "../../lib/validations/record";
import type { StudyRecord, RecordSearchParams } from "../../types/record";

const RECORD_API_URL = "http://localhost:3000/records";

export const findAll = async (): Promise<StudyRecord[]> => {
  const response = await fetch(RECORD_API_URL);

  if (!response.ok) {
    throw new Error("学習記録の取得に失敗しました");
  }
  const data: StudyRecord[] = await response.json();
  return data;
};
export const searchRecords = async ({
  title,
  category,
  status,
  sort = "studyDate",
  order = "desc",
}: RecordSearchParams): Promise<StudyRecord[]> => {
  const params = new URLSearchParams();

  if (title) {
    params.set("title_like", title);
  }
  if (category) {
    params.set("category", category);
  }
  if (status) {
    params.set("status", status);
  }

  params.set("_sort", sort);
  params.set("_order", order ?? "asc");

  const response = await fetch(`${RECORD_API_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error("学習記録の取得に失敗しました");
  }

  return response.json();
};

export const getRecordById = async (id: string): Promise<StudyRecord> => {
  const response = await fetch(`${RECORD_API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("学習記録の取得に失敗しました");
  }
  const data: StudyRecord = await response.json();
  return data;
};

export const createRecord = async (
  request: RecordInput,
): Promise<StudyRecord> => {
  const response = await fetch(RECORD_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("登録に失敗しました");
  }

  const data: StudyRecord = await response.json();
  return data;
};

export const updateRecord = async (
  id: string,
  request: RecordInput,
): Promise<StudyRecord> => {
  const response = await fetch(`${RECORD_API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("更新に失敗しました");
  }

  const data: StudyRecord = await response.json();
  return data;
};

export const deleteRecord = async (id: string): Promise<void> => {
  const response = await fetch(`${RECORD_API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("削除に失敗しました");
  }
};
