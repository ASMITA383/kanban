import { useState } from "react";
import Column from "../Columns/Column";
import ListView from "../Lists/Listview";
import type { ColumnType, TaskItemType } from "../../Types/kanban";
import styles from "./Board.module.css";
import { generateTasks } from "../../TaskGenerator/GenerateTask";
const Board = () => {
  const columns: ColumnType[] = [
    {
      id: "todo",
      name: "To-Do",
      status: "todo",
    },
    {
      id: "inprogress",
      name: "In Progress",
      status: "inprogress",
    },
    {
      id: "inreview",
      name: "In Review",
      status: "inreview",
    },
    {
      id: "done",
      name: "Done",
      status: "done",
    },
  ];

  const [tasks, setTasks] = useState<TaskItemType[]>(generateTasks(500));

  const [draggedTask, setDraggedTask] = useState<TaskItemType | null>(null);
  const [kanbanView, setKanbanView] = useState<"column" | "list" | "timeline">(
    "column",
  );

  return (
    <>
      <div className={styles.header}>
        <button
          className={`${styles.viewBtn} ${
            kanbanView === "column" ? styles.activeBtn : ""
          }`}
          onClick={() => setKanbanView("column")}
        >
          Column View
        </button>
        <button
          className={`${styles.viewBtn} ${
            kanbanView === "list" ? styles.activeBtn : ""
          }`}
          onClick={() => setKanbanView("list")}
        >
          List View
        </button>
        <button
          className={`${styles.viewBtn} ${
            kanbanView === "timeline" ? styles.activeBtn : ""
          }`}
          onClick={() => setKanbanView("timeline")}
        >
          Timeline View
        </button>
      </div>
      {kanbanView === "column" && (
        <div className={styles.board}>
          {columns.map((column) => {
            const filteredTasks = tasks.filter(
              (task) => task.status === column.status,
            );
            return (
              <Column
                key={column.id}
                column={column}
                tasks={filteredTasks}
                draggedTask={draggedTask}
                setDraggedTask={setDraggedTask}
                setTasks={setTasks}
              />
            );
          })}
        </div>
      )}

      {kanbanView === "list" && <ListView tasks={tasks} setTasks={setTasks} />}

      {kanbanView === "timeline" && <div>Timeline View Coming Soon</div>}
    </>
  );
};

export default Board;
