import React, { useState, useEffect, useCallback } from 'react';
import { motion, useSpring } from 'motion/react';

export function CatCursor() {
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const springX = useSpring(0, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(0, { stiffness: 150, damping: 20, mass: 0.5 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    springX.set(e.clientX);
    springY.set(e.clientY);
    if (!isVisible) setIsVisible(true);
  }, [springX, springY, isVisible]);

  useEffect(() => {
    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [handleMouseMove]);

  return (
    <motion.div
      className="fixed pointer-events-none z-[9999] hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: isVisible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          scale: isClicking ? 0.75 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className="select-none"
        style={{ width: 0, height: 0, overflow: 'hidden' }}
      />
    </motion.div>
  );
}