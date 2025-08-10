"use client";

import React from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="flex items-center justify-between p-6 bg-gray-100 shadow-md">
      <h1 className="text-4xl font-bold text-primary cursor-pointer">
        <Link href="/">Versus Voice</Link>
      </h1>

      <ul className="flex space-x-6 text-lg">
        <li>
          <Link href="/">Home</Link>
        </li>

        {status === "loading" ? (
          <li>Loading...</li>
        ) : session ? (
          <>
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li>
              <button
                onClick={() => signOut()}
                className="text-red-600 hover:underline cursor-pointer"
                aria-label="Logout"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/login">Log In</Link>
            </li>
            <li>
              <Link href="/register">Sign Up</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
