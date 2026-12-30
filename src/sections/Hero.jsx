import { memo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import SpacetimeGrid from '@components/SpacetimeGrid';
import '@styles/hero.css';

gsap.registerPlugin(ScrollTrigger);

function BlackHole() {
    return (
        <div className="fd-hero--blackhole-container fd-hero-anim-video">
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                disablePictureInPicture
                disableRemotePlayback
                poster="data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs="
                className="fd-hero--blackhole-video"
            >
                <source src="/blackhole.webm" type="video/webm" />
            </video>
            <div className="fd-hero--blackhole-overlay" />
        </div>
    );
}

const HeroScreen = memo(function HeroScreen() {
    const heroRef = useRef(null);
    const wordmarkRef = useRef(null);
    const [isWordmarkRising, setIsWordmarkRising] = useState(false);
    const { t } = useTranslation();

    useGSAP(() => {
        if (typeof window === 'undefined') return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const isMobile = window.innerWidth <= 768;
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (isMobile) {
            tl.from('.fd-hero-anim-wordmark, .fd-hero-anim-identity', {
                opacity: 0,
                y: 16,
                duration: 0.6,
                stagger: 0.08,
                clearProps: 'transform,opacity',
            });
            return;
        }

        tl.from('.fd-hero-anim-video', { y: -70, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0)
            .from('.fd-hero-anim-grid', { opacity: 0, duration: 0.8, clearProps: 'opacity' }, 0.1)
            .from('.fd-hero--wordmark-svg', { opacity: 0, duration: 0.9, clearProps: 'opacity' }, 0.15)
            .from('.fd-hero-anim-identity', { x: -36, opacity: 0, duration: 0.75, clearProps: 'transform,opacity' }, 0.28);

        /* PORTFOLIO rises ABOVE the Navbar (z-index: 1100) as soon as scroll starts
           and docks pixel-perfectly onto .nav-letta-logo's exact center & width */
        const wrapEl = wordmarkRef.current;
        if (!wrapEl) return;

        gsap.set(wrapEl, { yPercent: -50, y: 0, scale: 1 });

        const getTargetMetrics = () => {
            const navLogo = document.querySelector('.nav-letta-logo');
            const startCenterY = window.innerHeight * 0.33;
            if (!navLogo) {
                return { y: 35 - startCenterY, scale: 0.1 };
            }
            const logoRect = navLogo.getBoundingClientRect();
            const targetCenterY = logoRect.top + logoRect.height / 2;
            const currentScale = Number(gsap.getProperty(wrapEl, 'scale')) || 1;
            const unscaledWidth = (wrapEl.getBoundingClientRect().width / currentScale) || window.innerWidth;
            return {
                y: targetCenterY - startCenterY,
                scale: logoRect.width / unscaledWidth,
            };
        };

        const syncHandoff = (p) => {
            const navLogo = document.querySelector('.nav-letta-logo');
            const docked = p >= 0.99;

            wrapEl.style.zIndex = p > 0.005 ? '1100' : '7';
            const rising = p > 0.02;
            wrapEl.classList.toggle('is-rising', rising);
            setIsWordmarkRising((prev) => (prev === rising ? prev : rising));

            wrapEl.style.opacity = docked ? '0' : '1';
            wrapEl.style.visibility = docked ? 'hidden' : 'visible';
            if (navLogo) {
                navLogo.classList.toggle('is-visible', docked);
            }
        };

        const tween = gsap.to(wrapEl, {
            y: () => getTargetMetrics().y,
            scale: () => getTargetMetrics().scale,
            ease: 'none',
            scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: '36% top',
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => syncHandoff(self.progress),
                onRefresh: (self) => syncHandoff(self.progress),
            },
        });

        if (tween.scrollTrigger) {
            syncHandoff(tween.scrollTrigger.progress);
        }
    }, { scope: heroRef });

    return (
        <section id="home" className="fd-hero--container" ref={heroRef}>
            {/* ─── SCENE BACKGROUND ─── */}
            <BlackHole />

            {/* ─── DARK GRADIENT OVERLAY ─── */}
            <div className="fd-scene--overlay" />

            {/* ─── SPACETIME GRID ─── */}
            <div className="fd-hero-anim-grid">
                <SpacetimeGrid />
            </div>

            {/* ─── FULL-WIDTH MAGAZINE PORTFOLIO WORDMARK (rises over Navbar on scroll) ─── */}
            <div
                ref={wordmarkRef}
                className="fd-hero--wordmark-wrap fd-hero-anim-wordmark"
                aria-hidden="true"
            >
                <svg
                    className="fd-hero--wordmark-svg"
                    viewBox="0 0 1000 275"
                    preserveAspectRatio="xMidYMid meet"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="portfolioVioletGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#d2bfff" stopOpacity="0.34" />
                            <stop offset="68%" stopColor="#9466ff" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#000000" stopOpacity="0.02" />
                        </linearGradient>
                        <linearGradient id="portfolioRisingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#e2d4ff" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#bfa3ff" stopOpacity="0.9" />
                        </linearGradient>
                    </defs>
                    <g transform="translate(0, 258) scale(1, 1.72)">
                        <text
                            x="0"
                            y="0"
                            textAnchor="start"
                            textLength="1000"
                            lengthAdjust="spacingAndGlyphs"
                            fill={isWordmarkRising ? 'url(#portfolioRisingGrad)' : 'url(#portfolioVioletGrad)'}
                            className="fd-hero--wordmark-text"
                        >
                            PORTFOLIO
                        </text>
                    </g>
                </svg>
            </div>

            {/* ─── MAIN CONTENT: LEFT IDENTITY OVER PORTFOLIO ─── */}
            <div className="fd-hero--main-layer">
                <div className="fd-hero--bottom-grid">
                    <div className="fd-hero--identity fd-hero-anim-identity">
                        <span className="fd-hero--eyebrow">{t("hero.iam", "I am")}</span>
                        <h1 className="fd-hero--name">
                            Fernando
                            <br />
                            Delvalle
                        </h1>

                        {/* 4-point star + hairline divider between Name and Title */}
                        <div className="fd-hero--name-divider" aria-hidden="true">
                            <svg
                                className="fd-hero--star-icon"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M12 1C12.4 7.4 16.6 11.6 23 12C16.6 12.4 12.4 16.6 12 23C11.6 16.6 7.4 12.4 1 12C7.4 11.6 11.6 7.4 12 1Z" />
                            </svg>
                            <span className="fd-hero--divider-line" />
                        </div>

                        <p className="fd-hero--role-title">
                            {t("hero.roleTitle", "Desarrollador Full Stack & Tech Lead en Otterly")}
                        </p>
                        <p className="fd-hero--short-desc">
                            {t(
                                "hero.shortDesc",
                                "Construyo ecosistemas digitales donde la arquitectura, el diseño y la experiencia de usuario convergen. Lidero Otterly con foco en excelencia técnica y visión estratégica de negocio."
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default HeroScreen;
