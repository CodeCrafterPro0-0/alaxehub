import { supabase } from "@/lib/supabase";

type ReviewListProps = {
    slug: string;
};
export default async function ReviewList({
    slug,
}: ReviewListProps) {
    const { data: reviews } = await supabase 
                                            .from("reviews")
                                            .select("*")
                                            .eq("project_slug", slug)
                                            .order("created_at", {
                                                ascending: false,
                                            });

    return (
        <div className="mt-12">
            <h2 className="mb-12 text-2xl font-bold">Reviews</h2>

            <div className="space-y-4">
                {reviews?.map((review) => (
                    <div
                        key={review.id}
                        className="rounde-2xl border border-white/10 bg-white/5 p-5">
                            <p className="mb-2">{"⭐".repeat(review.rating)}</p>
                            <p className="text-white/80">{review.comment}</p>
                            <p className="mt-4 text-sm text-white/50">-{review.username}</p>
                        </div>
                ))}
            </div>
        </div>
    );
}