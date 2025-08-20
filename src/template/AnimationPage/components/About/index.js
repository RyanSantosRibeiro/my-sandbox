// About.jsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      aboutRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top bottom",
          end: "top center",
          markers: true, // aqui aparecem os indicadores
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500"
    >
      <h2 className="text-4xl font-bold">About Section</h2>
    </section>
  );
}
