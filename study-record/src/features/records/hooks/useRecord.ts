import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  create,
  deleteById,
  findById,
  search,
  update,
} from "../../api/recordApi";
import type { RecordSearchParams } from "../../../types/record";

import type { RecordInput } from "../../../lib/validations/record";

export const useRecords = (params: RecordSearchParams) => {
  return useQuery({
    queryKey: ["records", "list", params],
    queryFn: () => search(params),
    retry: false,
  });
};

export const useDetailRecord = (recordId?: string) => {
  return useQuery({
    queryKey: ["records", "detail", recordId],
    queryFn: () => findById(recordId!),
    enabled: !!recordId,
  });
};

export const useCreateRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: create,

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
      update(id, data),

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
    mutationFn: deleteById,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["records"],
      });
    },
  });
};
