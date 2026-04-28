import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (isRegister) {
        const response = await register(form);
        setMessage(response.data.message || "Registration successful. You can login now.");
        setIsRegister(false);
      } else {
        await login(form);
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card">
        <div className="grid md:grid-cols-2">
          <div className="hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-10 text-white md:block">
            <h1 className="text-4xl font-extrabold leading-tight">SmartPark SIMS</h1>
            <p className="mt-4 text-brand-50">
              Stock Inventory Management System for SparePart, StockIn, StockOut and Reports.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="animate-slideIn p-8 md:p-10">
            <h2 className="text-2xl font-bold text-brand-900">{isRegister ? "Create Account" : "Login"}</h2>
            <p className="mt-1 text-sm text-brand-700">Use your username and strong password.</p>

            <div className="mt-6 space-y-4">
              <input
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={onChange}
                required
                className="w-full rounded-xl border border-brand-200 px-4 py-3 outline-none transition focus:border-brand-500"
              />
              <input
                name="password"
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={onChange}
                required
                className="w-full rounded-xl border border-brand-200 px-4 py-3 outline-none transition focus:border-brand-500"
              />
            </div>

            {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
            {message && <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            >
              {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsRegister((prev) => !prev);
                setError("");
                setMessage("");
              }}
              className="mt-4 w-full rounded-xl border border-brand-200 px-4 py-3 font-medium text-brand-800 transition hover:bg-brand-50"
            >
              {isRegister ? "Back to Login" : "Create New Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
