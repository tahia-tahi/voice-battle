"use client";

import { useEffect, useState } from "react";
import DebateCard from "@/components/debate/DebateCard";

export default function DebatesPage() {
  const [debates, setDebates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDebates() {
      try {
        const res = await fetch("/api/debates");
        if (!res.ok) throw new Error("Failed to fetch debates");
        const data = await res.json();
        setDebates(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchDebates();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading debates...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (debates.length === 0)
    return <p className="text-center mt-10">No debates found.</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Browse Debates</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {debates.map((debate) => (
          <DebateCard key={debate._id} debate={debate} />
        ))}
      </div>
    </div>
  );
}
