    "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setErrorMsg("Wrong email or password. Please try again.");
      return;
    }

    router.push("/admin");
  }

  return (
    <main className="p-6">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-md space-y-4 rounded-2xl bg-white p-6 shadow"
      >
        <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>

        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded border p-2 text-gray-900"
        />

        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded border p-2 text-gray-900"
        />

        {errorMsg && <p className="text-red-600">{errorMsg}</p>}

        <button
          type="submit"
          className="rounded-full bg-blue-900 px-6 py-2 font-bold text-white"
        >
          Log in
        </button>
      </form>
    </main>
  );
}
