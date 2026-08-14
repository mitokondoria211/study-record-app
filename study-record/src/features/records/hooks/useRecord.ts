import { useQuery } from "@tanstack/react-query";

import { findById, search } from "../../api/recordApi";
import type { RecordSearchParams } from "../../../types/record";
export const useRecords = (params: RecordSearchParams) => {
  return useQuery({
    queryKey: ["records", params],
    queryFn: () => search(params),
    retry: false,
  });
};

export const useDetailRecord = (recordId?: string) => {
  return useQuery({
    queryKey: ["detail", recordId],
    queryFn: () => findById(recordId!),
    enabled: !!recordId,
  });
};
