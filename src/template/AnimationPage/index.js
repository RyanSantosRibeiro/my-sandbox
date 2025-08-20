// AnimationPage.jsx
"use client";
import { useEffect, useRef, createContext, useContext } from "react";
import gsap from "gsap"; 
import { ScrollSmoother } from "gsap/ScrollSmoother";
import Hero from "./components/Hero";
import About from "./components/About";

gsap.registerPlugin(ScrollSmoother);

const SmootherContext = createContext(null);
export const useSmoother = () => useContext(SmootherContext);

export default function AnimationPage() {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const smootherRef = useRef(null);

  useEffect(() => {
    smootherRef.current = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.2,
      effects: true,
    });
    return () => smootherRef.current?.kill();
  }, []);

  return (
    <SmootherContext.Provider value={smootherRef}>
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          <Hero />
          <About />
        </div>
      </div>
    </SmootherContext.Provider>
  );
}
