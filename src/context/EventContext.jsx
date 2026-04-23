import { createContext, useContext, useState } from "react";

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState([]);

  // =========================
  // EVENT CRUD
  // =========================

  const addEvent = ({
    name,
    venue = "",
    startTime,
    endTime,
    allowedDomain,
  }) => {
    setEvents((prev) => [
      ...prev,
      {
        id: Date.now(),
        name,
        venue,
        startTime,
        endTime,
        allowedDomain,
        cameras: [],
        tasks: [],
      },
    ]);
  };

  const updateEvent = (eventId, updates) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId ? { ...e, ...updates } : e
      )
    );
  };

  const deleteEvent = (eventId) => {
    setEvents((prev) =>
      prev.filter((e) => e.id !== eventId)
    );
  };

  // =========================
  // CAMERA FUNCTIONS (unchanged)
  // =========================

  const addCamera = (eventId, camera) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, cameras: [...e.cameras, camera] }
          : e
      )
    );
  };

  const removeCamera = (eventId, cameraId) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              cameras: e.cameras.filter(
                (c) => c.id !== cameraId
              ),
            }
          : e
      )
    );
  };

  // =========================
  // TASK + SUBTASK FUNCTIONS
  // =========================

  const addTask = (eventId, taskName) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              tasks: [
                ...e.tasks,
                {
                  id: Date.now(),
                  name: taskName,
                  subtasks: [],
                },
              ],
            }
          : e
      )
    );
  };

  const deleteTask = (eventId, taskId) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              tasks: e.tasks.filter(
                (t) => t.id !== taskId
              ),
            }
          : e
      )
    );
  };

  const addSubtask = (eventId, taskId, name) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              tasks: e.tasks.map((t) =>
                t.id === taskId
                  ? {
                      ...t,
                      subtasks: [
                        ...t.subtasks,
                        {
                          id: Date.now(),
                          name,
                          done: false,
                        },
                      ],
                    }
                  : t
              ),
            }
          : e
      )
    );
  };

  const toggleSubtask = (
    eventId,
    taskId,
    subtaskId
  ) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              tasks: e.tasks.map((t) =>
                t.id === taskId
                  ? {
                      ...t,
                      subtasks: t.subtasks.map((s) =>
                        s.id === subtaskId
                          ? { ...s, done: !s.done }
                          : s
                      ),
                    }
                  : t
              ),
            }
          : e
      )
    );
  };

  // =========================
  // PROGRESS HELPERS
  // =========================

  const getTaskProgress = (task) => {
    if (!task.subtasks.length) return 0;
    const done = task.subtasks.filter(
      (s) => s.done
    ).length;
    return Math.round(
      (done / task.subtasks.length) * 100
    );
  };

  const getEventProgress = (event) => {
    if (!event.tasks.length) return 0;
    const total = event.tasks.reduce(
      (sum, t) => sum + getTaskProgress(t),
      0
    );
    return Math.round(total / event.tasks.length);
  };

  return (
    <EventContext.Provider
      value={{
        events,

        // event
        addEvent,
        updateEvent,
        deleteEvent,

        // cameras
        addCamera,
        removeCamera,

        // tasks
        addTask,
        deleteTask,
        addSubtask,
        toggleSubtask,

        // progress
        getTaskProgress,
        getEventProgress,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventContext);
}
