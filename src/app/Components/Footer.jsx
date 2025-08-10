import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 text-center">
      <p>© {new Date().getFullYear()} Versus Voice. All rights reserved.</p>
      <p className="mt-2 text-sm">
        Built with ❤️ using Next.js and Tailwind CSS.
      </p>
    </footer>
  );
}
