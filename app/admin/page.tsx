"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import AddTourForm from "../components/AddTourForm";
import AdminToursList from "../components/AdminToursList";
import AdminReviewsList from "../components/AdminReviewsList";
import AdminBookingsList from "../components/AdminBookingsList";
import AdminMessagesList from "../components/AdminMessagesList";
import EditTourForm from "../components/EditTourForm";
import AdminSlidesManager from "../components/AdminSlidesManager";
import AdminGalleryManager from "../components/AdminGalleryManager";
import AddBlogForm from "../components/AddBlogForm";
import AdminBlogList from "../components/AdminBlogList";
import EditBlogForm from "../components/EditBlogForm";
import AdminSidebar, { type AdminSection } from "../components/AdminSidebar";
import AdminOverview from "../components/AdminOverview";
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

const SECTION_TITLES: Record<AdminSection, string> = {
  overview: "Overview",
  tours: "Tours",
  bookings: "Bookings",
  reviews: "Reviews",
  blog: "Blog",
  "hero-slides": "Hero Slides",
  gallery: "Gallery",
  messages: "Messages",
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [section, setSection] = useState<AdminSection>("overview");
  const router = useRouter();
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [showAddTour, setShowAddTour] = useState(false);
  const [showAddBlog, setShowAddBlog] = useState(false);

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
    <div className="flex min-h-screen overflow-x-clip bg-sand">
      <div className="hidden md:block"><AdminSidebar active={section} onSelect={setSection} onSignOut={handleSignOut} /></div>
      <main className="min-w-0 flex-1 space-y-10 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-nile">{SECTION_TITLES[section]}</h1>
          <button onClick={handleSignOut} className="rounded-full bg-nile px-4 py-2 font-bold text-sand md:hidden">Sign out</button>
        </div>
        {section === "overview" && <AdminOverview tours={tours} bookings={bookings} reviews={reviews} />}
        {section === "hero-slides" && <AdminSlidesManager />}
        {section === "gallery" && <AdminGalleryManager />}
        {section === "tours" && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-nile">Tours</h2>
              <button onClick={() => setShowAddTour(!showAddTour)} className="rounded-full bg-gold px-5 py-2 font-bold text-nile">{showAddTour ? "Cancel" : "+ Add Tour"}</button>
            </div>
            {showAddTour && <AddTourForm onAdded={() => { loadTours(); setShowAddTour(false); }} />}
            <AdminToursList tours={tours} onDelete={deleteTour} onEdit={setEditingTour} />
            {editingTour && (
              <EditTourForm tour={editingTour} onSaved={() => { setEditingTour(null); loadTours(); }} onCancel={() => setEditingTour(null)} />
            )}
          </section>
        )}
        {section === "blog" && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-nile">Blog</h2>
              <button onClick={() => setShowAddBlog(!showAddBlog)} className="rounded-full bg-gold px-5 py-2 font-bold text-nile">{showAddBlog ? "Cancel" : "+ Add Article"}</button>
            </div>
            {showAddBlog && <AddBlogForm onAdded={() => { loadPosts(); setShowAddBlog(false); }} />}
            {editingPost && (
              <EditBlogForm post={editingPost} onSaved={() => { setEditingPost(null); loadPosts(); }} onCancel={() => setEditingPost(null)} />
            )}
            <AdminBlogList posts={posts} onChanged={loadPosts} onEdit={setEditingPost} />
          </section>
        )}
        {section === "bookings" && <AdminBookingsList bookings={bookings} />}
        {section === "messages" && <AdminMessagesList />}
        {section === "reviews" && <AdminReviewsList reviews={reviews} onApprove={approveReview} onDelete={deleteReview} />}
      </main>
    </div>
  );
}


