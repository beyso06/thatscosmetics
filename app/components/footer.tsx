import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bottom-0 w-full flex items-center justify-between p-4 bg-white">
      <div>
        <p className="text-sm text-gray-600">
          &copy; {new Date().getFullYear()} THATS.
        </p>
        <Link
          href="/datenschutz"
          className="mt-4 inline-block text-zinc-500 hover:text-zinc-300"
        >
          Datenschutzerklärung
        </Link>
        {" | "}
        <Link
          href="/impressum"
          className="mt-4 inline-block text-zinc-500 hover:text-zinc-300"
        >
          Impressum
        </Link>
      </div>
    </footer>
  );
}
