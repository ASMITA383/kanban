**DESCRIPTION**---

1. The Kanban Board is a web application built using React.js + TypeScript that allows users to manage their tasks and projects efficiently in a organisation.
2. The application supports viewing task details which includes task title, priority, assignee details and due date both in a Kanban column view, in a tabular format and in timeline view, enabling users to add new tasks, to edit existing task details, to delete task details, also to sort details based on title, priority and due date.
3. It also indicates total number of tasks in each column and allows us to drag and drop tasks from one column to another.

**TECH STACK**---

1. React
2. TypeScript
3. Vite
4. CSS Modules

**How to Run the Project**---

1. Clone the repository

git clone <your-repo-url>
cd <project-folder>

2. Install dependencies

npm install

3. Run the development server

npm run dev

App will run at localhost.

4. Build for production

npm run build

**State Management Decision**---
I chose React's built-in state management (useState + props) instead of external libraries like Redux or Zustand for it's simpler architecture as the project is medium -small scale.

**Drag-and-Drop Approach**---
Implemented drag-and-drop using native browser APIs.

**Approach**:
onDragStart --- store dragged task ID
onDragOver --- allow drop
onDrop --- update task state

**Lighthouse Performance**
Lighthouse Performance score 100 on desktop, for screenshot please refer to the path "\public\lighthouse_performance.png"
