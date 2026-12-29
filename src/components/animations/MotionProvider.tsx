"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * reducedMotion="user" turns off transform animations for visitors who
 * enabled "reduce motion" in their OS settings.
 */
const MotionProvider = ({ children }: { children: ReactNode }) => (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
