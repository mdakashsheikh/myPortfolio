import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    /** Maximum rotation in degrees. */
    max?: number;
}

/** Wrapper that tilts its content in 3D toward the pointer. */
const TiltCard = ({ children, className = "", max = 12 }: TiltCardProps) => {
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 18 });
    const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 18 });

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
    };

    const reset = () => {
        px.set(0.5);
        py.set(0.5);
    };

    return (
        <motion.div
            onPointerMove={onMove}
            onPointerLeave={reset}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default TiltCard;
