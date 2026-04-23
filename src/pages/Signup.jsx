import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/phoenix-logo.svg";
import OtpModal from "../components/OtpModal";

function Signup() {
  const [showOtp, setShowOtp] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      alert("Passwords do not match");
      return;
    }

    setShowOtp(true);
  };

  return (
    <>
      <div className="min-h-screen flex">
        {/* LEFT PANEL */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black to-gray-800 text-white p-12 flex-col justify-between">
          <div>
            <img src={logo} className="h-12 mb-6" />
            <h1 className="text-3xl font-bold leading-snug">
              Join Phoenix Live
            </h1>
            <p className="text-gray-400 mt-4 max-w-sm">
              Create your account to monitor events, tasks,
              and live camera feeds in real time.
            </p>
          </div>

          <p className="text-sm text-gray-500">© Phoenix Live</p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex w-full md:w-1/2 items-center justify-center p-8">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold mb-2">
              Create account
            </h2>
            <p className="text-gray-500 mb-6">
              Sign up to get started
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder="Full name"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-black"
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                required
                type="email"
                placeholder="Email address"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-black"
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <input
                required
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-black"
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
              />

              <input
                required
                type="password"
                placeholder="Confirm password"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-black"
                onChange={(e) =>
                  setForm({
                    ...form,
                    confirm: e.target.value,
                  })
                }
              />

              <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition">
                Create account
              </button>
            </form>

            {/* SIGN IN LINK */}
            <p className="text-xs text-gray-400 mt-6 text-center">
              Already have an account?{" "}
              <Link
                to="/"
                className="text-black font-medium hover:underline"
              >
                Sign in instead
              </Link>
            </p>
          </div>
        </div>
      </div>

      {showOtp && (
        <OtpModal
          email={form.email}
          onClose={() => setShowOtp(false)}
        />
      )}
    </>
  );
}

export default Signup;
