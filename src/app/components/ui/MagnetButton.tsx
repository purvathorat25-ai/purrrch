import { motion } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/app/components/ui/utils";

interface MagnetButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number; // How strong the pull is
}

export function MagnetButton({ children, className, onClick, strength = 30 }: MagnetButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    setPosition({ x: middleX / (width / strength), y: middleY / (height / strength) });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.button
      ref={ref}
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-full transition-colors",
        className
      )}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
