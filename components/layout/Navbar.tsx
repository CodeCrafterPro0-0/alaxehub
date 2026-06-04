"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        async function getUser() {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                setUsername(null);
                return;
            }

            const { data: profile } = await supabase
                                                    .from("profiles")
                                                    .select("username")
                                                    .eq("id", user.id)
                                                    .single();

            setUsername(profile?.username ?? null);
        }

        getUser();
    }, []);

    async function handleLogout() {
        await supabase.auth.signOut();
        window.location.reload();
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                <h1 className="text-3xl font-extrabold tracking-tight">AlaxeHub</h1>
                <div className="flex items-center gap-4">
                    {username ? (
                        <>
                            <p className="text-sm text-white/60">{username}</p>

                            <button onClick={handleLogout} className="rounded-xl border border-white/10 px-5 py-2 transition hover:bg-white/10">Logout</button>
                        </>
                    ): (
                        <>
                            <a href="/login" className="rounded-xl border border-white/10 px-5 py-2 transition hover:bg-white/10">Login</a>
                            <a href="/signup" className="rounded-xl bg-white px-5 py-2 font-semibold text-black transition hover:opacity-80">Sign Up</a>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}