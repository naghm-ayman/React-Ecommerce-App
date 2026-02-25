import { useState } from "react";
import { useAuth } from "../Store/authStore";
import { useMutation } from "@tanstack/react-query";
import { registerRequest } from "../Services/authApi";
import { Link, useNavigate } from "react-router";
import AuthLayout from "../Components/AuthLayout";

export default function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = useAuth((state) => state.register);
  const login = useAuth((state) => state.login);
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: registerRequest,
    onSuccess: (data) => {
      register(data);
      login({ ...data, token: "fake-token" });
      navigate("/");
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    mutation.mutate({
      firstName,
      lastName,
      username: email, 
      email,
      password,
      image: `https://i.pravatar.cc/150?u=${email}`,
    });
  }

  return (
    <AuthLayout
      title="Join Us"
      subtitle="Join us to start shopping and save your favorites."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Name Row */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="space-y-1 md:w-1/2">
            <label className="text-xs text-gray-400 ml-1">First Name</label>
            <input
              type="text"
              placeholder="John"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="auth-input"
            />
          </div>
          <div className="space-y-1 md:w-1/2">
            <label className="text-xs text-gray-400 ml-1">Last Name</label>
            <input
              type="text"
              placeholder="Doe"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="auth-input"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-xs text-gray-400 ml-1">Email Address</label>
          <input
            type="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="auth-input"
          />
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="text-xs text-gray-400 ml-1">Create Password</label>
          <input
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="auth-input"
          />
        </div>

        {mutation.isError && (
          <p className="text-red-600 text-sm ml-1">
            {mutation.error.message || "Registration failed. Please try again."}
          </p>
        )}

        <div className="flex items-end justify-between mt-10">
          <div className="text-sm hover:cursor-pointer">
            <p className="text-gray-400">Already have an account?</p>
            <Link 
              to="/login" 
              className="font-bold text-gray-700 hover:text-gray-800"
            >
              Login Now <span className="bg-linear-to-r from-gray-300 to-gray-700 bg-clip-text text-transparent">&gt;&gt;&gt;</span>
            </Link>
          </div>

          <button 
            type="submit" 
            disabled={mutation.isPending} 
            className="btn px-6 py-2 text-lg md:px-8 md:py-3 font-bold md:text-xl shadow-lg transition-transform"
          >
            {mutation.isPending ? "Creating..." : "Sign Up"}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}