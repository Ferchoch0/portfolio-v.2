import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const coreRef = useRef(null);
  const ringRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100, angle: 0 });
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const moveCoreX = coreRef.current ? gsap.quickTo(coreRef.current, 'x', { duration: 0.12, ease: 'power3.out' }) : null;
    const moveCoreY = coreRef.current ? gsap.quickTo(coreRef.current, 'y', { duration: 0.12, ease: 'power3.out' }) : null;
    const rotCore = coreRef.current ? gsap.quickTo(coreRef.current, 'rotation', { duration: 0.18, ease: 'power2.out' }) : null;
    const moveRingX = ringRef.current ? gsap.quickTo(ringRef.current, 'x', { duration: 0.28, ease: 'power3.out' }) : null;
    const moveRingY = ringRef.current ? gsap.quickTo(ringRef.current, 'y', { duration: 0.28, ease: 'power3.out' }) : null;

    const mouseMove = (e) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const prevX = posRef.current.x;
      const prevY = posRef.current.y;

      if (prevX !== -100 && prevY !== -100) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
          const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
          const currentAngle = posRef.current.angle;
          const targetAngle = angle + 90;
          let diff = targetAngle - (currentAngle % 360);
          if (diff > 180) diff -= 360;
          if (diff < -180) diff += 360;
          posRef.current.angle = currentAngle + diff;
          rotCore?.(posRef.current.angle);
        }
      }

      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      moveCoreX?.(e.clientX);
      moveCoreY?.(e.clientY);
      moveRingX?.(e.clientX);
      moveRingY?.(e.clientY);
    };

    const mouseDown = () => setClicked(true);
    const mouseUp = () => setClicked(false);

    const handleMouseOver = (e) => {
      const isInteractive = Boolean(
        e.target.closest('a, button, input, textarea, select, [role="button"], .clickable')
      );
      setHovered(isInteractive);
    };

    window.addEventListener('mousemove', mouseMove, { passive: true });
    window.addEventListener('mousedown', mouseDown);
    window.addEventListener('mouseup', mouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      window.removeEventListener('mousedown', mouseDown);
      window.removeEventListener('mouseup', mouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div
        ref={coreRef}
        className={`custom-cursor-core ${hovered ? 'hovered' : ''} ${clicked ? 'clicked' : ''}`}
        style={{ opacity: visible ? undefined : 0 }}
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${hovered ? 'hovered' : ''} ${clicked ? 'clicked' : ''}`}
        style={{ opacity: visible ? undefined : 0 }}
      />
    </>
  );
};

export default CustomCursor;
