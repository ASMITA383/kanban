export type PriorityType = "low" | "medium" | "high" | "critical";

export type StatusType = "todo" | "inprogress" | "inreview" | "done";

export interface TaskItemType {
  id: number;
  name: string;
  assignee: string;
  priority: PriorityType;
  status: StatusType;
  date: string;
}

export interface ColumnType {
  id: StatusType;
  name: string;
  status: StatusType;
}
