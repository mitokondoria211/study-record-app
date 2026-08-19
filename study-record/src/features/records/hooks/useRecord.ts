import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createRecord,
  deleteRecord,
  getRecordById,
  searchRecords,
  updateRecord,
} from "../../api/recordApi";
import type { RecordSearchParams } from "../../../types/record";

import type { RecordInput } from "../../../lib/validations/record";

export const useRecords = (params: RecordSearchParams) => {
  return useQuery({
    queryKey: ["records", "list", params],
    queryFn: () => searchRecords(params),
    retry: false,
  });
};

export const useDetailRecord = (recordId?: string) => {
  return useQuery({
    queryKey: ["records", "detail", recordId],
    queryFn: () => getRecordById(recordId!),
    enabled: !!recordId,
  });
};

export const useCreateRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createRecord,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["records"],
      });
    },
  });
};
export const useUpdateRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: RecordInput }) =>
      updateRecord(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["records"],
      });
    },
  });
};

export const useDeleteRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteRecord,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["records"],
      });
    },
  });
};
