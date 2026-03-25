import styles from "./Task.module.css";
import type { PriorityType, TaskItemType } from "../../Types/kanban";

interface Props {
  formData: {
    name: string;
    assignee: string;
    priority: PriorityType;
    date: string;
  };
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  handleAddTask: () => void;
  setShowForm: (value: boolean) => void;
  editingTask: TaskItemType | null;
}
const AddTaskModal = ({
  formData,
  handleChange,
  handleAddTask,
  setShowForm,
  editingTask,
}: Props) => {
  return (
    <>
      <div className={styles.overlay}>
        <div className={styles.formCard}>
          <input
            name="name"
            placeholder="Task title"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            name="assignee"
            placeholder="Assignee"
            value={formData.assignee}
            onChange={handleChange}
          />

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />

          <div className={styles.formActions}>
            <button onClick={handleAddTask}>
              {editingTask ? "Update Task" : "Add Task"}
            </button>
            <button onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      </div>
    </>
  );
};
export default AddTaskModal;
