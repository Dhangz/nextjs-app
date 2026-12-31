"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1>Home Page</h1>

      <h1>This is the second message</h1>

      <p>lorem ipsum dolor sit amet</p>

      <Link href={"/about"}>Go to About Page</Link>
      <Link href={"/about"}>Go to Contact Page</Link>
    </div>
  );
}
