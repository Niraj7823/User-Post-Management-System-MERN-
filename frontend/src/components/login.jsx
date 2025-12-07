// src/pages/LoginPage.tsx
import { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function LoginPage({
  setIsLoggedIn,
  setRole,
  switchToRegister,
}) {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/v1/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Save token
      localStorage.setItem("token", data.token);

      localStorage.setItem("role", data.user.role);

      // Mark user as logged in
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      setRole(data.user.role);
      alert("Login Successful!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div
          className="bg-gray-100 rounded-3xl shadow-2xl p-10
                        shadow-gray-300/50 
                        [background:linear-gradient(145deg,#f0f0f0,#cacaca)]
                        border border-gray-300/30"
        >
          <div className="text-center mb-10">
            <div
              className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 
                            shadow-xl flex items-center justify-center 
                            ring-8 ring-white/50"
            >
              <LogIn className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mt-6">
              Welcome Back
            </h1>
            <p className="text-gray-600">Enter your credentials to access</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-6 py-5 pr-16 rounded-2xl bg-gray-100 border-2 border-gray-300/50 
                           text-gray-800 text-lg placeholder-gray-400
                           focus:border-teal-400 focus:ring-4 focus:ring-teal-300/30
                           focus:shadow-lg focus:shadow-teal-500/20
                           transition-all duration-300 outline-none"
                placeholder="••••••••"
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
              className="w-full py-5 mt-6 rounded-2xl font-bold text-white text-lg
                         bg-gradient-to-r from-emerald-500 to-teal-600
                         hover:from-emerald-600 hover:to-teal-700
                         active:scale-98 transform transition-all duration-300
                         shadow-2xl shadow-emerald-600/40
                         flex items-center justify-center gap-3"
            >
              Sign In
              <LogIn size={22} />
            </button>
          </form>

          <p className="text-center mt-8 text-gray-600">
            Don't have an account?{" "}
            <a
              onClick={switchToRegister}
              className="font-bold text-emerald-600 hover:text-emerald-700"
            >
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
