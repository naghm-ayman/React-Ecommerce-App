import { useState } from "react";
import { useAuth } from "../Store/authStore";
import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../Services/authApi";
import { Link, useLocation, useNavigate } from "react-router";
import AuthLayout from "../Components/AuthLayout";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";


  const login = useAuth((state) => state.login);
  const mutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      login(data)
      navigate(from, { replace: true });
    }
  })

  function handleSubmit(e) {
    e.preventDefault()

    mutation.mutate({
      username,
      password,
    })
  }

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Log in now to explore all the features and benefits of our platform and see what's new."
    >

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs text-gray-400 ml-1">Enter your Username</label>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="auth-input"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-gray-400 ml-1">Enter your Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="auth-input"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between text-xs py-2 space-y-1">
          <label className="flex items-center text-gray-500">
            <input
              type="checkbox"
              className="mr-2 rounded border-gray-300 accent-gray-600"
            />
            Remember my account
          </label>
          <a href="#" className=" text-gray-400 hover:text-gray-500 ">Forgot Password?</a>
        </div>

        {mutation.isError && (
          <div className="text-red-600">Invalid username or password</div>
        )}

        <div className="flex items-end justify-between mt-10 ">
          <div className="text-sm hover:cursor-pointer">
            <p className="text-gray-400">Don't have an account?</p>
            <Link to="/signup" className="font-bold text-gray-700 hover:text-gray-800 hover:cursor-pointer">Register Now  <span className="bg-linear-to-r from-gray-300 to-gray-700 bg-clip-text text-transparent">&gt;&gt;&gt;</span></Link>
          </div>

          <button type="submit" disabled={mutation.isPending} className="btn px-6 py-2 text-lg md:px-8 md:py-3 font-bold md:text-xl shadow-lg transition-transform">
            {mutation.isPending ? "Logging in..." : "Login"}
          </button>

        </div>
      </form>

    </AuthLayout>
  )
}