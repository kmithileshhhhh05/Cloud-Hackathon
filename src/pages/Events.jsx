import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";

function Events() {
  const navigate = useNavigate();
  const { events } = useEvents();
  const { user } = useAuth();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  if (!user) return null;

  const now = Date.now();
  const userDomain = user.email.split("@")[1];

  /* =========================
     DOMAIN FILTER (DO NOT TOUCH)
  ========================= */
  const visibleEvents =
    user.role === "admin" || user.role === "internal"
      ? events
      : events.filter((e) => e.allowedDomain === userDomain);

  /* =========================
     STATUS CALC
  ========================= */
  const getStatus = (event) => {
    const start = new Date(event.startTime).getTime();
    const end = new Date(event.endTime).getTime();

    if (now < start) return "upcoming";
    if (now >= start && now <= end) return "live";
    return "completed";
  };

  /* =========================
     FILTER + SEARCH
  ========================= */
  const filteredEvents = visibleEvents
    .filter((e) =>
      filter === "all" ? true : getStatus(e) === filter
    )
    .filter((e) =>
      `${e.name} ${e.venue || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const badgeStyles = {
    upcoming: "bg-blue-100 text-blue-700",
    live: "bg-green-100 text-green-700",
    completed: "bg-gray-200 text-gray-700",
  };

  return (
    <>
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">Events</h1>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search events or venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 border rounded-md px-3 py-2
            focus:outline-none focus:ring-2 focus:ring-black"
          />

          {/* DROPDOWN FILTER */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-44 border rounded-md px-3 py-2 bg-white
            focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="all">All Events</option>
            <option value="upcoming">Upcoming</option>
            <option value="live">Live</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {filteredEvents.length === 0 && (
        <p className="text-gray-500">No events found.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((event) => {
          const status = getStatus(event);

          return (
            <div
              key={event.id}
              onClick={() => navigate(`/events/${event.id}`)}
              className="bg-white rounded-xl shadow p-6 cursor-pointer
              hover:shadow-lg transition flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold">
                  {event.name}
                </h2>

                {/* ✅ VENUE */}
                {event.venue && (
                  <p className="text-sm text-gray-600 mt-1">
                    📍 {event.venue}
                  </p>
                )}

                <p className="text-sm text-gray-500 mt-1">
                  {new Date(event.startTime).toLocaleString()}
                </p>

                <p className="text-xs text-gray-400">
                  Ends at{" "}
                  {new Date(event.endTime).toLocaleString()}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-sm rounded-full font-medium ${badgeStyles[status]}`}
              >
                {status.charAt(0).toUpperCase() +
                  status.slice(1)}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Events;
