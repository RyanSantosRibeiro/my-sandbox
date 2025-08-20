// Hero.jsx
"use client";

import { useSmoother } from "../..";

export default function Hero() {
  const smootherRef = useSmoother();

  const handleJump = () => {
    smootherRef.current?.scrollTo("#about", true, "top top");
  };

  return (
    <section
      id="hero"
      className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 to-blue-500"
    >
      <h1 className="text-5xl font-bold">ScrollSmoother</h1>
      <button
        onClick={handleJump}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Jump to About
      </button>
    </section>
  );
}
