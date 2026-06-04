"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
// import { userAgent } from "next/server";
import { useState } from "react";

type ReviewFormProps = {
    slug: string;
};

export default function ReviewForm({
    slug,
}: ReviewFormProps) {

    const router = useRouter();
    const [rating, setRating ] = useState(5);
    const [comment, setComment ] = useState("");

    async function handleSubmit() {
        const {
            data: {user},
        } = await supabase.auth.getUser();

        if (!user) {
            alert("Please login first!!!");
            return;
        }

        const {data: profile} = await supabase
                                              .from("profiles")
                                              .select("username")
                                              .eq("id", user.id)
                                              .single();

        const { error } = await supabase
                                        .from("reviews")
                                        .insert({
                                            user_id: user.id,
                                            username: profile?.username,
                                            project_slug: slug,
                                            rating,
                                            comment,
                                        });

        if (error) {
            console.error(error);
            alert(error.message);
            return;
        }

        setComment("");
        setRating(5);

        router.refresh();
    }

    return (
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="mb-6 text-2xl font-bold">Leave a Review</h2>

            <select
                value={rating}
                onChange={(e) =>
                    setRating(Number(e.target.value))
                }
                className="mb-4 w-full rounded-xl bg-black/30 p-3">
                    <option value={5}>⭐⭐⭐⭐⭐</option>
                    <option value={4}>⭐⭐⭐⭐</option>
                    <option value={3}>⭐⭐⭐</option>
                    <option value={2}>⭐⭐</option>
                    <option value={1}>⭐</option>
                </select>

                <textarea
                    value={comment}
                    onChange={(e) =>
                        setComment(e.target.value)
                    }
                    placeholder="Write your thoughts"
                    className="min-h-30 w-full rounded-xl bg-black/30 p-4"/>

                <button 
                    onClick={handleSubmit}
                    className="mt-4 rounded-xl bg-white px-5 py-3 font-semibold text-black">Submit Review</button>
        </div>
    );
}