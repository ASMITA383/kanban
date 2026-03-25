import { useState } from "react";
import Task from "../Tasks/Task";
import type {
  ColumnType,
  TaskItemType,
  PriorityType,
} from "../../Types/kanban";
import styles from "./Column.module.css";
import AddTaskModal from "../Tasks/AddTaskModal";

interface Props {
  column: ColumnType;
  tasks: TaskItemType[];
  draggedTask: TaskItemType | null;
  setDraggedTask: (task: TaskItemType | null) => void;
  setTasks: (
    task: TaskItemType[] | ((prev: TaskItemType[]) => TaskItemType[]),
  ) => void;
}
const Column = ({
  column,
  tasks,
  draggedTask,
  setDraggedTask,
  setTasks,
}: Props) => {
  const [isDragging, setIsDragging] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    assignee: "",
    priority: "low" as PriorityType,
    date: "",
  });
  const [editingTask, setEditingTask] = useState<TaskItemType | null>(null);

  const handleDroptask = () => {
    if (!draggedTask) return;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === draggedTask.id ? { ...task, status: column.status } : task,
      ),
    );

    setDraggedTask(null);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddTask = () => {
    if (!formData.name.trim()) return;

    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? { ...t, ...formData, status: column.status }
            : t,
        ),
      );
    } else {
      const newTask: TaskItemType = {
        id: Date.now(),
        name: formData.name,
        assignee: formData.assignee,
        priority: formData.priority,
        status: column.status,
        date: new Date(formData.date).toLocaleDateString(),
      };
      setTasks((prev) => [...prev, newTask]);
    }

    setFormData({
      name: "",
      assignee: "",
      priority: "low",
      date: "",
    });
    setEditingTask(null);
    setShowForm(false);
  };

  const handleEditClick = (task: TaskItemType) => {
    setFormData({
      name: task.name,
      assignee: task.assignee,
      priority: task.priority,
      date: task.date,
    });

    setEditingTask(task);
    setShowForm(true);
  };
  return (
    <div
      className={`${styles.column} ${isDragging ? styles.active : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={() => {
        handleDroptask();
        setIsDragging(false);
      }}
    >
      <div className={styles.header}>
        <h2>
          {column.name}({tasks.length})
        </h2>
        <button className={styles.addBtn} onClick={() => setShowForm(true)}>
          +
        </button>
      </div>
      <div className={styles.tasksSection}>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            setDraggedTask={setDraggedTask}
            setTasks={setTasks}
            onEdit={handleEditClick}
          />
        ))}
      </div>
      {showForm ? (
        <AddTaskModal
          formData={formData}
          handleChange={handleChange}
          handleAddTask={handleAddTask}
          setShowForm={setShowForm}
          editingTask={editingTask}
        />
      ) : (
        <button
          className={styles.addTaskContainer}
          onClick={() => setShowForm(true)}
        >
          +Add new task
        </button>
      )}
    </div>
  );
};

export default Column;
