"use client";

import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center py-12 px-4">
      <h1 className="text-5xl font-bold mb-4 text-center">
        Welcome to <span className="text-primary">Versus Voice</span> 🎤
      </h1>

      <p className="text-lg text-gray-600 mb-8 text-center max-w-2xl">
        Join the ultimate arena for ideas — take a stance, share your arguments,
        and let the community decide who wins.
      </p>

      <div className="flex gap-4">
        <Link href="/debates/create" passHref>
          <button className="btn btn-primary">Start a Debate</button>
        </Link>
        <Link href="/debates" passHref>
          <button className="btn btn-outline">Browse Debates</button>
        </Link>
      </div>
    </section>
  );
}
