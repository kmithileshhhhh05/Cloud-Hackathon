import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user } = useAuth();
  const { events } = useEvents();
  const navigate = useNavigate();

  if (!user) return null;

  const now = Date.now();
  const userDomain = user.email.split("@")[1];

  const visibleEvents =
    user.role === "admin" || user.role === "internal"
      ? events
      : events.filter((e) => e.allowedDomain === userDomain);

  const getStatus = (event) => {
    const start = new Date(event.startTime).getTime();
    const end = new Date(event.endTime).getTime();

    if (now < start) return "upcoming";
    if (now >= start && now <= end) return "live";
    return "completed";
  };

  const liveEvents = visibleEvents.filter(
    (e) => getStatus(e) === "live"
  );

  const upcomingEvents = visibleEvents.filter(
    (e) => getStatus(e) === "upcoming"
  );

  const completedEvents = visibleEvents.filter(
    (e) => getStatus(e) === "completed"
  );

  const totalCameras = visibleEvents.reduce(
    (sum, e) => sum + e.cameras.length,
    0
  );

  const nextEvent = upcomingEvents
    .slice()
    .sort(
      (a, b) =>
        new Date(a.startTime) - new Date(b.startTime)
    )[0];

  const formatCountdown = (date) => {
    if (!date) return "—";
    const diff = new Date(date) - Date.now();
    if (diff <= 0) return "Started";

    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor(
      (diff % 3600000) / 60000
    );
    return `${hrs}h ${mins}m`;
  };

  return (
    <>
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          Welcome back
        </h1>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">
            Live Events
          </p>
          <p className="text-3xl font-bold mt-2">
            {liveEvents.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">
            Upcoming Events
          </p>
          <p className="text-3xl font-bold mt-2">
            {upcomingEvents.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">
            Completed Events
          </p>
          <p className="text-3xl font-bold mt-2">
            {completedEvents.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">
            Total Cameras
          </p>
          <p className="text-3xl font-bold mt-2">
            {totalCameras}
          </p>
        </div>
      </div>

      {/* NEXT EVENT */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="font-semibold mb-2">
          Next Event
        </h2>

        {nextEvent ? (
          <div
            onClick={() =>
              navigate(`/events/${nextEvent.id}`)
            }
            className="cursor-pointer hover:bg-gray-50 p-3 rounded transition"
          >
            <p className="font-medium">
              {nextEvent.name}
            </p>
            <p className="text-sm text-gray-500">
              Starts in{" "}
              {formatCountdown(nextEvent.startTime)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            No upcoming events
          </p>
        )}
      </div>

      {/* LIVE EVENTS */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">
          Live Events
        </h2>

        {liveEvents.length === 0 ? (
          <p className="text-sm text-gray-500">
            No live events right now.
          </p>
        ) : (
          <div className="space-y-3">
            {liveEvents.map((event) => (
              <div
                key={event.id}
                onClick={() =>
                  navigate(`/events/${event.id}`)
                }
                className="border rounded p-3 cursor-pointer hover:bg-gray-50 transition"
              >
                <p className="font-medium">
                  {event.name}
                </p>
                <p className="text-sm text-green-600">
                  Live now
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;
