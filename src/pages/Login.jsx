import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/phoenix-logo.svg";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT PANEL */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black to-gray-800 text-white p-12 flex-col justify-between">
        <div>
          <img src={logo} alt="Phoenix Live" className="h-12 mb-6" />
          <h1 className="text-3xl font-bold leading-snug">
            Real-time Event
            <br />
            Operations Dashboard
          </h1>
          <p className="text-gray-400 mt-4 max-w-sm">
            Monitor progress, manage tasks, and watch live event
            setups — all in one place.
          </p>
        </div>

        <p className="text-sm text-gray-500">© Phoenix Live</p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
          <p className="text-gray-500 mb-6">
            Sign in to continue to Phoenix Live
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* PASSWORD FIELD (UI ONLY FOR NOW) */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition"
            >
              Sign in
            </button>
          </form>

          {/* SIGN UP LINK */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              New to Phoenix Live?{" "}
              <Link
                to="/signup"
                className="text-black font-medium hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>

          <p className="text-xs text-gray-400 mt-6">
            Access is role-based. Permissions are assigned automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
