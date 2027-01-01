"use client";
import { Button } from "@mantine/core";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1>Home Page</h1> <br />
      <Button component={Link} href="/contact">
        Next link button
      </Button>
    </div>
  );
}
