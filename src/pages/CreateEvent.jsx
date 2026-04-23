import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import SuccessModal from "../components/SuccessModal";

function CreateEvent() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [venue, setVenue] = useState("");

  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");

  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");

  const [allowedDomain, setAllowedDomain] = useState("");
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const closePicker = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  useEffect(() => {
    if (!showSuccess) return;

    const t = setTimeout(() => {
      setShowSuccess(false);
      navigate("/admin");
    }, 2500);

    return () => clearTimeout(t);
  }, [showSuccess, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!startDate || !startTime || !endDate || !endTime) {
      setError("Start and end date/time are required");
      return;
    }

    const startMs = new Date(`${startDate}T${startTime}:00`).getTime();
    const endMs = new Date(`${endDate}T${endTime}:00`).getTime();

    if (endMs <= startMs) {
      setError("End time must be after start time");
      return;
    }

    const domain = allowedDomain.includes("@")
      ? allowedDomain.split("@")[1]
      : allowedDomain;

    addEvent({
      name: name.trim(),
      venue: venue.trim(),
      startTime: new Date(startMs).toISOString(),
      endTime: new Date(endMs).toISOString(),
      allowedDomain: domain.toLowerCase(),
    });

    setName("");
    setVenue("");
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
    setAllowedDomain("");
    setShowSuccess(true);
  };

  return (
    <>
      {showSuccess && (
        <SuccessModal
          title="Event Created"
          description="Redirecting to admin panel…"
          onClose={() => {
            setShowSuccess(false);
            navigate("/admin");
          }}
        />
      )}

      <h1 className="text-2xl font-bold mb-6">Create Event</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow max-w-lg space-y-4"
      >
        {error && <p className="text-sm text-red-600">{error}</p>}

        <input
          required
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        <input
          required
          placeholder="Venue"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        {/* START */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-600">Start</p>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-center">
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded px-3 py-2"
            />

            <input
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="border rounded px-3 py-2"
            />

            <button
              type="button"
              onClick={closePicker}
              className="h-10 px-4 rounded-lg border text-sm
              text-gray-600 hover:text-black hover:border-black transition"
            >
              Done
            </button>
          </div>
        </div>

        {/* END */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-600">End</p>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-center">
            <input
              type="date"
              required
              min={startDate}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded px-3 py-2"
            />

            <input
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="border rounded px-3 py-2"
            />

            <button
              type="button"
              onClick={closePicker}
              className="h-10 px-4 rounded-lg border text-sm
              text-gray-600 hover:text-black hover:border-black transition"
            >
              Done
            </button>
          </div>
        </div>

        <input
          required
          placeholder="Allowed domain (amazon.com)"
          value={allowedDomain}
          onChange={(e) => setAllowedDomain(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        <button className="bg-black text-white px-4 py-2 rounded w-full">
          Create Event
        </button>
      </form>
    </>
  );
}

export default CreateEvent;
