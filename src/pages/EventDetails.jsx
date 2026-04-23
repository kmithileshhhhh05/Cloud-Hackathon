import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventContext";

function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const {
    events,
    addCamera,
    removeCamera,
    addTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    getTaskProgress,
    getEventProgress,
  } = useEvents();

  const event = events.find((e) => String(e.id) === id);

  const [camName, setCamName] = useState("");
  const [rtsp, setRtsp] = useState("");
  const [newTask, setNewTask] = useState("");
  const [newSubtask, setNewSubtask] = useState({});
  const [expandedTasks, setExpandedTasks] = useState({});
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!event) return <p className="text-gray-500">Event not found.</p>;

  const userDomain = user.email.split("@")[1];
  const hasAccess =
    user.role === "admin" ||
    user.role === "internal" ||
    event.allowedDomain === userDomain;

  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
        <p className="text-gray-500">
          You don’t have permission to view this event.
        </p>
      </div>
    );
  }

  const start = new Date(event.startTime).getTime();
  const end = new Date(event.endTime).getTime();

  let status = "upcoming";
  if (now >= start && now <= end) status = "live";
  if (now > end) status = "completed";

  const isReadOnly = status === "completed";
  const canEdit =
    !isReadOnly &&
    (user.role === "admin" || user.role === "internal");

  const overallProgress = getEventProgress(event);

  // 🔢 TASK STATUS COUNTS
  const completedTasks = event.tasks.filter(
    (t) => getTaskProgress(t) === 100
  ).length;

  const inProgressTasks = event.tasks.filter((t) => {
    const p = getTaskProgress(t);
    return p > 0 && p < 100;
  }).length;

  const pendingTasks = event.tasks.filter(
    (t) => getTaskProgress(t) === 0
  ).length;

  return (
    <>
      {/* HEADER */}
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{event.name}</h1>
          <span
            className={`px-4 py-1 rounded-full text-sm font-medium ${
              status === "live"
                ? "bg-green-100 text-green-700"
                : status === "upcoming"
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {status === "live"
              ? "Live now"
              : status === "upcoming"
              ? "Upcoming"
              : "Completed"}
          </span>
        </div>

        {event.venue && (
          <p className="text-sm text-gray-600 mt-1">📍 {event.venue}</p>
        )}
      </div>

      {/* OVERALL PROGRESS */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="flex justify-between mb-2">
          <span className="font-semibold">Overall Progress</span>
          <span className="font-semibold">{overallProgress}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        {/* STATUS COUNTS */}
        <div className="flex gap-6 text-sm text-gray-600 mt-3">
          <div className="flex items-center gap-1">
            <span className="text-green-600">✔</span>
            <span>{completedTasks} Completed</span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-yellow-500">◔</span>
            <span>{inProgressTasks} In Progress</span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-gray-400">○</span>
            <span>{pendingTasks} Pending</span>
          </div>
        </div>
      </div>

      {/* TASKS */}
      <div className="bg-white rounded-xl shadow p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">Tasks</h2>

        {canEdit && (
          <div className="mb-4 flex gap-2">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add task..."
              className="border px-3 py-2 rounded flex-1"
            />
            <button
              onClick={() => {
                if (!newTask) return;
                addTask(event.id, newTask);
                setNewTask("");
              }}
              className="bg-black text-white px-4 rounded"
            >
              Add
            </button>
          </div>
        )}

        <div className="space-y-4">
          {event.tasks.map((task) => {
            const taskProgress = getTaskProgress(task);
            const isExpanded = expandedTasks[task.id];

            return (
              <div key={task.id} className="border rounded p-4">
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() =>
                    setExpandedTasks({
                      ...expandedTasks,
                      [task.id]: !isExpanded,
                    })
                  }
                >
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{task.name}</h3>
                    {taskProgress === 100 && (
                      <span className="text-green-600 text-sm">✔</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">
                      {taskProgress}%
                    </span>
                    <span className="text-gray-400">
                      {isExpanded ? "▴" : "▾"}
                    </span>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${taskProgress}%` }}
                  />
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-2">
                    {task.subtasks.map((s) => (
                      <div key={s.id} className="flex items-center gap-2 text-sm">
                        {canEdit ? (
                          <input
                            type="checkbox"
                            checked={s.done}
                            onChange={() =>
                              toggleSubtask(event.id, task.id, s.id)
                            }
                          />
                        ) : (
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              s.done
                                ? "bg-green-500 border-green-500"
                                : "border-gray-300"
                            }`}
                          >
                            {s.done && (
                              <span className="w-2 h-2 bg-white rounded-full" />
                            )}
                          </span>
                        )}

                        <span
                          className={
                            s.done ? "line-through text-gray-500" : ""
                          }
                        >
                          {s.name}
                        </span>
                      </div>
                    ))}

                    {canEdit && (
                      <div className="flex gap-2 mt-3">
                        <input
                          placeholder="Add subtask..."
                          value={newSubtask[task.id] || ""}
                          onChange={(e) =>
                            setNewSubtask({
                              ...newSubtask,
                              [task.id]: e.target.value,
                            })
                          }
                          className="border px-3 py-1 rounded flex-1 text-sm"
                        />
                        <button
                          onClick={() => {
                            if (!newSubtask[task.id]) return;
                            addSubtask(
                              event.id,
                              task.id,
                              newSubtask[task.id]
                            );
                            setNewSubtask({
                              ...newSubtask,
                              [task.id]: "",
                            });
                          }}
                          className="text-sm bg-gray-200 px-3 rounded"
                        >
                          Add
                        </button>
                      </div>
                    )}

                    {canEdit && (
                      <button
                        onClick={() => deleteTask(event.id, task.id)}
                        className="text-xs text-red-500 mt-3"
                      >
                        Delete Task
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CAMERAS */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Cameras</h2>

        {canEdit && (
          <div className="flex gap-2 mb-4">
            <input
              placeholder="Camera Name"
              value={camName}
              onChange={(e) => setCamName(e.target.value)}
              className="border px-3 py-2 rounded w-1/3"
            />
            <input
              placeholder="RTSP URL"
              value={rtsp}
              onChange={(e) => setRtsp(e.target.value)}
              className="border px-3 py-2 rounded flex-1"
            />
            <button
              onClick={() => {
                if (!camName || !rtsp) return;
                addCamera(event.id, {
                  id: Date.now(),
                  name: camName,
                  rtsp,
                });
                setCamName("");
                setRtsp("");
              }}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        )}

        <ul className="space-y-2">
          {event.cameras.map((cam) => (
            <li
              key={cam.id}
              className="border p-3 rounded flex justify-between"
            >
              <span>{cam.name}</span>
              {canEdit && (
                <button
                  onClick={() => removeCamera(event.id, cam.id)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default EventDetails;
