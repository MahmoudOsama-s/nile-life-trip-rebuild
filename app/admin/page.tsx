"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import AddTourForm from "../components/AddTourForm";
import AdminStats from "../components/AdminStats";
import AdminToursList from "../components/AdminToursList";
import AdminReviewsList from "../components/AdminReviewsList";
import AdminBookingsList from "../components/AdminBookingsList";
import EditTourForm from "../components/EditTourForm";
import AdminSlidesManager from "../components/AdminSlidesManager";
import AddBlogForm from "../components/AddBlogForm";
import AdminBlogList from "../components/AdminBlogList";
import type { BlogPost } from "../lib/blog";

type Booking = {
  id: number;
  tour_title: string;
  name: string;
  booking_date: string;
  guests: number;
};
type Review = {
  id: number;
  tour_title: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
};
type Tour = {
  id: number;
  slug: string;
  title: string;
  city: string;
  price: number;
  duration: string;
  description: string;
  image: string | null;
  old_price: number | null;
  rating: number | null;
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [editingTour, setEditingTour] = useState<Tour | null>(null);

async function handleSignOut() {
  await supabase.auth.signOut();
  router.push("/admin/login");
}
  async function loadTours() {
    const { data } = await supabase
      .from("tours")
      .select("*")
      .order("id");
    setTours(data ?? []);
  }
async function loadReviews() {
  const { data } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });
  if (data) setReviews(data);
}
async function loadPosts() {
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });
  setPosts(data ?? []);
}

async function approveReview(id: number) {
  await supabase.from("reviews").update({ approved: true }).eq("id", id);
  loadReviews();
}

async function deleteReview(id: number) {
  await supabase.from("reviews").delete().eq("id", id);
  loadReviews();
}
  useEffect(() => {
    async function load() {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        router.push("/admin/login");
        return;
      }

      const { data: bookingsData } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      setBookings(bookingsData ?? []);
      await loadTours();
      await loadReviews();
      await loadPosts();
      setLoading(false);
    }

    load();
  }, [router]);

  async function deleteTour(id: number) {
    await supabase.from("tours").delete().eq("id", id);
    await loadTours();
  }

  if (loading) {
    return (
      <main className="p-6">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <button
        onClick={handleSignOut}
        className="rounded-full bg-nile px-4 py-1 font-bold text-sand"
      >
        Sign out
      </button>
      <AdminStats
        toursCount={tours.length}
        bookingsCount={bookings.length}
        reviewsCount={reviews.length}
      />
      <AdminSlidesManager />
      <AddTourForm onAdded={loadTours} />
      <AdminToursList
        tours={tours}
        onDelete={deleteTour}
        onEdit={setEditingTour}
      />
      {editingTour && (
        <EditTourForm
          tour={editingTour}
          onSaved={() => {
            setEditingTour(null);
            loadTours();
          }}
          onCancel={() => setEditingTour(null)}
        />
      )}
      <AddBlogForm onAdded={loadPosts} />
      <AdminBlogList posts={posts} onChanged={loadPosts} />
      <AdminBookingsList bookings={bookings} />
      <AdminReviewsList
        reviews={reviews}
        onApprove={approveReview}
        onDelete={deleteReview}
      />
    </main>
  );
}
