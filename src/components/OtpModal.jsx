import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OtpModal({ email, onClose }) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState(false);

  const handleVerify = () => {
    if (otp !== "123456") {
      setError(true);
      setTimeout(() => setError(false), 500);
      return;
    }

    onClose();
    navigate("/dashboard");
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div
        className={`bg-white p-6 rounded-xl w-full max-w-sm shadow-lg transition ${
          error ? "animate-shake" : ""
        }`}
      >
        <h2 className="text-xl font-bold mb-1">
          Verify your email
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          OTP sent to {email}
        </p>

        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="w-full border rounded-lg px-4 py-2 mb-3"
        />

        {error && (
          <p className="text-sm text-red-500 mb-2">
            Invalid OTP. Try again.
          </p>
        )}

        <button
          onClick={handleVerify}
          className="w-full bg-black text-white py-2 rounded-lg"
        >
          Verify
        </button>

        <button
          onClick={onClose}
          className="mt-3 text-sm text-gray-500 w-full"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default OtpModal;
