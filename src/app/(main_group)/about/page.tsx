"use client";

import { Button } from "@/components/ui/button";

import Link from "next/link";

export default function Aboutpage() {
  return (
    <div>
      <h1 className="font-bold text-4xl text-center">About Page</h1>
      <p>This is the about page of our application.</p>
      <br />
      <br />

      <div>
        <Button variant="secondary" size="lg">
          Go to Home
          <Link href="/"></Link>
        </Button>

        <br />

        <Link
          href={{
            pathname: "/",
            query: { about: "about" },
          }}
        ></Link>
        <br />
      </div>
    </div>
  );
}
