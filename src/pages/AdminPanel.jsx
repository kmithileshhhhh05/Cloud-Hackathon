import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";

function AdminPanel() {
  const navigate = useNavigate();
  const { events, updateEvent, deleteEvent } = useEvents();

  const [editingEvent, setEditingEvent] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    venue: "", // ✅ NEW
    startTime: "",
    endTime: "",
    allowedDomain: "",
  });

  const startEdit = (event) => {
    setEditingEvent(event);
    setError("");
    setForm({
      name: event.name,
      venue: event.venue || "", // ✅ LOAD VENUE
      startTime: event.startTime.slice(0, 16),
      endTime: event.endTime.slice(0, 16),
      allowedDomain: event.allowedDomain || "",
    });
  };

  const saveEdit = () => {
    if (!form.startTime || !form.endTime) {
      setError("Start and end time are required");
      return;
    }

    const startMs = new Date(form.startTime + ":00").getTime();
    const endMs = new Date(form.endTime + ":00").getTime();

    if (endMs <= startMs) {
      setError("End time must be after start time");
      return;
    }

    const domain = form.allowedDomain.includes("@")
      ? form.allowedDomain.split("@")[1]
      : form.allowedDomain;

    updateEvent(editingEvent.id, {
      name: form.name,
      venue: form.venue, // ✅ SAVE VENUE
      startTime: new Date(startMs).toISOString(),
      endTime: new Date(endMs).toISOString(),
      allowedDomain: domain.toLowerCase(),
    });

    setEditingEvent(null);
  };

  /* =========================
     SEARCH FILTER
  ========================= */
  const filteredEvents = events.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      (e.venue || "").toLowerCase().includes(search.toLowerCase()) || // ✅ SEARCH VENUE
      e.allowedDomain.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

      {/* QUICK ACTION */}
      <div className="mb-10">
        <div
          onClick={() => navigate("/admin/create-event")}
          className="bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg transition w-fit"
        >
          <h2 className="font-semibold">Create Event</h2>
          <p className="text-sm text-gray-500">
            Create new events safely
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name, venue or domain..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-96 border rounded-md px-3 py-2
          focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {/* EVENT LIST */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">Edit / Delete Events</h2>

        {filteredEvents.length === 0 ? (
          <p className="text-sm text-gray-500">
            No events found.
          </p>
        ) : (
          <div className="space-y-3">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="border rounded p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{event.name}</p>

                  {event.venue && (
                    <p className="text-sm text-gray-600">
                      📍 {event.venue}
                    </p>
                  )}

                  <p className="text-sm text-gray-500">
                    {new Date(event.startTime).toLocaleString()} →{" "}
                    {new Date(event.endTime).toLocaleString()}
                  </p>

                  <p className="text-xs text-gray-400">
                    Domain: {event.allowedDomain}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => startEdit(event)}
                    className="px-3 py-1 text-sm rounded bg-gray-100 hover:bg-gray-200"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setConfirmDelete(event)}
                    className="px-3 py-1 text-sm rounded text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {editingEvent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4">
            <h3 className="font-semibold text-lg">Edit Event</h3>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <input
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
              placeholder="Event name"
            />

            {/* ✅ VENUE INPUT */}
            <input
              value={form.venue}
              onChange={(e) =>
                setForm({ ...form, venue: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
              placeholder="Venue"
            />

            <input
              type="datetime-local"
              value={form.startTime}
              onChange={(e) =>
                setForm({ ...form, startTime: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
            />

            <input
              type="datetime-local"
              min={form.startTime}
              value={form.endTime}
              onChange={(e) =>
                setForm({ ...form, endTime: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
            />

            <input
              value={form.allowedDomain}
              onChange={(e) =>
                setForm({
                  ...form,
                  allowedDomain: e.target.value,
                })
              }
              className="w-full border px-3 py-2 rounded"
              placeholder="Allowed domain (e.g. amazon.com)"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingEvent(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl space-y-4">
            <p>
              Delete <b>{confirmDelete.name}</b>?
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  deleteEvent(confirmDelete.id);
                  setConfirmDelete(null);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminPanel;
