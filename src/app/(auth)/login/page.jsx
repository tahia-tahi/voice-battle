"use client";

import { signIn, useSession } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const { data: session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (session) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-base-200 rounded shadow text-center">
        <h2 className="text-2xl font-semibold mb-4">Welcome back!</h2>
        <p>{session.user?.name || session.user?.email}</p>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // signIn with credentials provider
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (result?.error) {
      setError(result.error);
    } else {
      // success: redirect to dashboard or homepage
      window.location.href = "/dashboard";
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-base-200 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-8 text-center">Login to Versus Voice</h1>

      <button
        onClick={() => signIn("google")}
        className="btn btn-outline btn-wide mb-8 w-full"
      >
        Sign in with Google
      </button>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {error && (
          <div className="text-red-600 text-center font-medium">{error}</div>
        )}

        <div>
          <label htmlFor="email" className="block mb-1 font-medium">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label htmlFor="password" className="block mb-1 font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="input input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  );
}
