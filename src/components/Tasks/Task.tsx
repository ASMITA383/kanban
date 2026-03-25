import styles from "./Task.module.css";
import type { TaskItemType } from "../../Types/kanban";

interface Props {
  task: TaskItemType;
  setDraggedTask: (task: TaskItemType | null) => void;
  setTasks: (
    task: TaskItemType[] | ((prev: TaskItemType[]) => TaskItemType[]),
  ) => void;
  onEdit: (task: TaskItemType) => void;
}
const Task = ({ task, setDraggedTask, setTasks, onEdit }: Props) => {
  const handleDelete = () => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  return (
    <div
      draggable
      className={`${styles.task} ${styles[task.priority.toLowerCase()]}`}
      onDragStart={() => setDraggedTask(task)}
    >
      <div className={styles.header}>
        <h2>{task.name}</h2>
        <button onClick={handleDelete} className={styles.deleteBtn}>
          🗑
        </button>
      </div>
      <div>
        <p>Priority: {task.priority}</p>
        <p>Assigned to: {task.assignee}</p>
        <p>Due Date: {task.date}</p>
      </div>
      <button className={styles.editBtn} onClick={() => onEdit(task)}>
        Edit
      </button>
    </div>
  );
};
export default Task;
