"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SetupProfilePage() {
  const [username, setUsername] = useState("");

  async function handleSave() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("You must be logged in.");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        username: username,
      });

    if (error) {
      console.error(error);
      alert(error.message);
      return;
    }

    alert("Username saved!");
    window.location.href = "/";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0f0f0f] px-6 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">

        <h1 className="mb-2 text-3xl font-bold">
          Choose a Username
        </h1>

        <p className="mb-6 text-white/60">
          This will be shown publicly instead of your email.
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none"
        />

        <button
          onClick={handleSave}
          className="mt-4 w-full rounded-xl bg-white py-3 font-semibold text-black"
        >
          Save Username
        </button>

      </div>
    </main>
  );
}