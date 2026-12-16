export type TaskId = number;

export type TaskStatus = "Completed" | "Ready" | "Waiting";

export interface Task {
  id: TaskId;
  name: string;
  workshop: string;
  duration: number; /** Duration in hours */
  status: TaskStatus;
  dependencies: TaskId[]; /** IDs of prerequisite tasks */
}
