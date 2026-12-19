"use client";

import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "./MotionPrimitives";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { CinematicCursor } from "@/components/labh/CinematicCursor";
import { CinematicLoader } from "./CinematicLoader";

export function AppMotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <CinematicLoader />
        <ScrollProgressBar />
        <CinematicCursor />
        {children}
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
