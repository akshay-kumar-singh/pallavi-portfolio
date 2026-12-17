"use client";
import { MotionConfig } from "framer-motion";

/* Respects the visitor's "reduce motion" setting for every animation on the page. */
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
