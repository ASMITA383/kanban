import { useState } from "react";
import type { TaskItemType, StatusType } from "../../Types/kanban";
import styles from "./ListView.module.css";

interface Props {
  tasks: TaskItemType[];
  setTasks: React.Dispatch<React.SetStateAction<TaskItemType[]>>;
}

type SortKey = "name" | "priority" | "date";

const ListView = ({ tasks, setTasks }: Props) => {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [ascending, setAscending] = useState(true);

  const priorityOrder = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setAscending(!ascending);
    } else {
      setSortKey(key);
      setAscending(true);
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    let valueA: any = a[sortKey];
    let valueB: any = b[sortKey];

    if (sortKey === "priority") {
      valueA = priorityOrder[a.priority];
      valueB = priorityOrder[b.priority];
    }

    if (sortKey === "date") {
      valueA = new Date(a.date).getTime();
      valueB = new Date(b.date).getTime();
    }

    if (valueA < valueB) return ascending ? -1 : 1;
    if (valueA > valueB) return ascending ? 1 : -1;
    return 0;
  });

  const handleStatusChange = (id: number, newStatus: StatusType) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)),
    );
  };

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th
            onClick={() => handleSort("name")}
            className={sortKey === "name" ? styles.active : ""}
          >
            Title
          </th>

          <th
            onClick={() => handleSort("priority")}
            className={sortKey === "priority" ? styles.active : ""}
          >
            Priority
          </th>

          <th
            onClick={() => handleSort("date")}
            className={sortKey === "date" ? styles.active : ""}
          >
            Due Date
          </th>

          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {sortedTasks.map((task) => (
          <tr key={task.id}>
            <td>{task.name}</td>
            <td>{task.priority}</td>
            <td>{task.date}</td>

            <td>
              <select
                value={task.status}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value as StatusType)
                }
              >
                <option value="todo">Todo</option>
                <option value="inprogress">In Progress</option>
                <option value="inreview">In Review</option>
                <option value="done">Done</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ListView;
