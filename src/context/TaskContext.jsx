import { createContext, useContext, useState } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [taskLibrary, setTaskLibrary] = useState([
    "Stage Setup",
    "Screen Installation",
    "Food & Catering",
  ]);

  const addToLibrary = (taskName) => {
    setTaskLibrary((prev) =>
      prev.includes(taskName) ? prev : [...prev, taskName]
    );
  };

  return (
    <TaskContext.Provider value={{ taskLibrary, addToLibrary }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskLibrary() {
  return useContext(TaskContext);
}
