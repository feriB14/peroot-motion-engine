import type {
  JobHistoryRecord,
  HistoryFilter
} from "./HistoryTypes";

export function filterHistory(
  records: JobHistoryRecord[],
  filter: HistoryFilter
): JobHistoryRecord[] {
  return records.filter(record => {
    return (
      (!filter.jobId || record.jobId === filter.jobId) &&
      (!filter.status || record.status === filter.status) &&
      (!filter.type || record.type === filter.type)
    );
  });
}

export function sortHistoryNewestFirst(
  records: JobHistoryRecord[]
): JobHistoryRecord[] {
  return [...records].sort(
    (a, b) =>
      b.finishedAt.localeCompare(a.finishedAt)
  );
}
