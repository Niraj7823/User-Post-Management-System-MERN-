// src/pages/RegisterPage.tsx
import { useState } from "react";
import axios from "axios";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function RegisterPage({ switchToLogin }) {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/users/register",
        form
      );

      localStorage.setItem("token", res.data.token);
      alert("Registration successful!");

      switchToLogin();
    } catch (error) {
      console.error("Registration Error:", error);
      alert(error?.response?.data?.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div
          className="bg-gray-100 rounded-3xl shadow-2xl p-10
                        [background:linear-gradient(145deg,#f0f0f0,#cacaca)]
                        border border-gray-300/30"
        >
          <div className="text-center mb-10">
            <div
              className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 
                            shadow-xl flex items-center justify-center 
                            ring-8 ring-white/50"
            >
              <UserPlus className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mt-6">
              Create Account
            </h1>
            <p className="text-gray-600">Join us – it's free forever</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <input
                type="text"
                required
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-gray-100 border-2 border-gray-300/50 
                           text-gray-800 text-lg placeholder-gray-400
                           focus:border-emerald-400 focus:ring-4 focus:ring-emerald-300/30
                           focus:shadow-lg focus:shadow-emerald-500/20
                           transition-all duration-300 outline-none"
                placeholder="Choose a username"
              />
            </div>

            <div className="relative">
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-6 py-5 rounded-2xl bg-gray-100 border-2 border-gray-300/50 
                           text-gray-800 text-lg placeholder-gray-400
                           focus:border-emerald-400 focus:ring-4 focus:ring-emerald-300/30
                           focus:shadow-lg focus:shadow-emerald-500/20
                           transition-all duration-300 outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-6 py-5 pr-16 rounded-2xl bg-gray-100 border-2 border-gray-300/50 
                           text-gray-800 text-lg placeholder-gray-400
                           focus:border-teal-400 focus:ring-4 focus:ring-teal-300/30
                           focus:shadow-lg focus:shadow-teal-500/20
                           transition-all duration-300 outline-none"
                placeholder="Create a strong password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-5 top-5 text-gray-500 hover:text-teal-600 transition"
              >
                {showPass ? <EyeOff size={24} /> : <Eye size={24} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 mt-6 rounded-2xl font-bold text-white text-lg
                         bg-gradient-to-r from-emerald-500 to-teal-600
                         hover:from-emerald-600 hover:to-teal-700
                         active:scale-98 transform transition-all duration-300
                         shadow-2xl shadow-emerald-600/40
                         flex items-center justify-center gap-3"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <UserPlus size={22} />}
            </button>
          </form>

          <p className="text-center mt-8 text-gray-600">
            Already have an account?{" "}
            <a
              onClick={switchToLogin}
              className="font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
