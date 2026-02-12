'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('cursor-hover')
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [isVisible]);

    return (
        <>
            <style jsx global>{`
        @media (hover: none) {
          .custom-cursor { display: none; }
          body { cursor: auto; }
        }
      `}</style>
            <motion.div
                className="custom-cursor fixed top-0 left-0 w-4 h-4 rounded-full bg-[#d4ff00] mix-blend-difference pointer-events-none z-[9999]"
                animate={{
                    x: mousePosition.x - (isHovering ? 20 : 8),
                    y: mousePosition.y - (isHovering ? 20 : 8),
                    width: isHovering ? 40 : 16,
                    height: isHovering ? 40 : 16,
                    backgroundColor: isHovering ? '#d4ff00' : '#d4ff00',
                }}
                transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 300,
                    mass: 0.5
                }}
                style={{
                    opacity: isVisible ? 1 : 0
                }}
            />
        </>
    );
}
