"use client";
import React, { useState, useEffect } from "react";
import { BRAND_NAME } from "@/app/brand";

const AmazonCarousel = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const slides = [
    {
      title: `Welcome to ${BRAND_NAME}`,
      subtitle: "A portfolio store built with Next.js and Firebase",
      background: "from-teal-800 to-teal-400",
    },
    {
      title: "Browse the sample catalog",
      subtitle: "Product data from the public DummyJSON API",
      background: "from-indigo-800 to-sky-400",
    },
    {
      title: "Try the demo checkout",
      subtitle: "No payment is taken and nothing ships",
      background: "from-rose-800 to-amber-400",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => 
          prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
      }, 500); // Half of our transition duration
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] lg:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`absolute w-full h-full bg-gradient-to-br ${slide.background} transition-opacity duration-1000 ${
            currentImageIndex === index
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <div className="flex h-1/2 flex-col items-center justify-center px-4 text-center text-white">
            <p className="text-2xl md:text-4xl font-bold">{slide.title}</p>
            <p className="mt-2 text-sm md:text-lg">{slide.subtitle}</p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-40% to-[var(--amazonGrey)]" />
        </div>
      ))}
    </div>
  );
};

export default AmazonCarousel;