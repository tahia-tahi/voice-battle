"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";

const debateSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  tags: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  duration: z.enum(["1", "12", "24"], "Select debate duration"),
  // image: you can add file input validation later
});

export default function CreateDebatePage() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(debateSchema),
  });

  async function onSubmit(data) {
    setLoading(true);

    // Convert tags string into array, e.g. "tech, ethics" -> ["tech", "ethics"]
    const tagsArray = data.tags
      ? data.tags.split(",").map((tag) => tag.trim())
      : [];

    // Prepare payload
    const payload = {
      ...data,
      tags: tagsArray,
      duration: Number(data.duration),
    };

    try {
      const res = await fetch("/api/debates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to create debate");

      alert("Debate created successfully!");
      // Optionally redirect or clear form here
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-200 rounded shadow mt-10">
      <h1 className="text-3xl font-bold mb-6">Create New Debate</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <label>
          Title
          <input
            {...register("title")}
            type="text"
            placeholder="Debate title"
            className="input input-bordered w-full"
          />
          {errors.title && <p className="text-error">{errors.title.message}</p>}
        </label>

        <label>
          Description
          <textarea
            {...register("description")}
            placeholder="Detailed description"
            className="textarea textarea-bordered w-full"
          />
          {errors.description && (
            <p className="text-error">{errors.description.message}</p>
          )}
        </label>

        <label>
          Tags (comma separated)
          <input
            {...register("tags")}
            type="text"
            placeholder="tech, ethics, politics"
            className="input input-bordered w-full"
          />
        </label>

        <label>
          Category
          <input
            {...register("category")}
            type="text"
            placeholder="e.g. Technology"
            className="input input-bordered w-full"
          />
          {errors.category && (
            <p className="text-error">{errors.category.message}</p>
          )}
        </label>

        <label>
          Debate Duration (hours)
          <select {...register("duration")} className="select select-bordered w-full">
            <option value="">Select duration</option>
            <option value="1">1 hour</option>
            <option value="12">12 hours</option>
            <option value="24">24 hours</option>
          </select>
          {errors.duration && (
            <p className="text-error">{errors.duration.message}</p>
          )}
        </label>

        {/* You can add an image upload input later here */}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary mt-4"
        >
          {loading ? "Creating..." : "Create Debate"}
        </button>
      </form>
    </div>
  );
}
