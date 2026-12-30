import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const SESSION_KEY = 'fd_intro_played';

export default function SmoothLoader() {
  const [isVisible, setIsVisible] = useState(false);
  const overlayRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || sessionStorage.getItem(SESSION_KEY)) {
      return;
    }

    sessionStorage.setItem(SESSION_KEY, '1');
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setIsVisible(false),
      });

      tl.fromTo(
        logoRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' }
      )
        .to(logoRef.current, { scale: 1.08, opacity: 0, duration: 0.3, ease: 'power2.in' }, '+=0.2')
        .to(overlayRef.current, { opacity: 0, duration: 0.35, ease: 'power2.out' }, '-=0.1');
    }, overlayRef);

    return () => ctx.revert();
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      className="fd-smooth-loader"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#0d0d0d',
        zIndex: 9999,
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <img
        ref={logoRef}
        src="/logo_blanco.png"
        alt="Logo Fernando Delvalle"
        style={{
          width: 'min(36vmin, 220px)',
          height: 'auto',
          objectFit: 'contain',
        }}
      />
    </div>
  );
}
