"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import SectionTitle from "@/components/atoms/SectionTitle";

const projectImages = [
  "/projects/image (1).png",
  "/projects/image(2).png",
  "/projects/image (3).png",
  "/projects/image (4).png",
  "/projects/image (5).png",
  "/projects/image (6).png",
  "/projects/image (7).png",
  "/projects/image(9).png",
  "/projects/image(10).png",
  "/projects/image (11).png",
];

// Double the images for a truly seamless loop
const marqueeImages = [...projectImages, ...projectImages];

export default function RecentWorksSlider() {
  return (
    <div className="w-full overflow-hidden bg-transparent">

      {/* Marquee Section - Editorial Gallery Window */}
      <div className="relative w-full overflow-hidden">
        {/* Professional Edge Fading Mask */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <motion.div
          className="flex items-center gap-4 md:gap-6 w-max px-12"
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {marqueeImages.map((src, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 group overflow-hidden rounded-xl"
              style={{ width: "360px", height: "240px" }}
            >
              <Image
                src={src}
                alt={`Research Outcome ${index % projectImages.length + 1}`}
                fill
                className="object-contain"
                sizes="360px"
                priority={index < 4}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
