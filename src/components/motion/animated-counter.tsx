"use client";

import { useEffect, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";

export function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1200, bounce: 0 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) setDisplay(value.toLocaleString());
    else motionValue.set(value);
  }, [inView, motionValue, reduceMotion, value]);

  useEffect(() => spring.on("change", (latest) => setDisplay(Math.round(latest).toLocaleString())), [spring]);

  return <span ref={ref}>{display}{suffix}</span>;
}
