export const generateTasks = (count: number) => {
  const priorities = ["low", "medium", "high", "critical"] as const;
  const statuses = ["todo", "inprogress", "inreview", "done"] as const;

  return Array.from({ length: count }, (_, i) => {
    const randomDays = Math.floor(Math.random() * 60) - 30;

    const date = new Date();
    date.setDate(date.getDate() + randomDays);

    return {
      id: i + 1,
      name: `Task ${i + 1}`,
      assignee: `User ${i % 5}`,
      priority: priorities[i % 3],
      status: statuses[i % 3],
      date: date.toISOString().split("T")[0],
    };
  });
};

export default generateTasks;
