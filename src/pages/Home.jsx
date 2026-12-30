import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import useIsMobile from "@hooks/useIsMobile";
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* Desktop (GSAP-heavy) */
import HeroScreen from "@sections/Hero";
import ExperienceProcess from "@sections/ExperienceProcess";
import AboutMe from "@sections/AboutMe";
import Works from "@sections/Works";
import Services from "@sections/Services";
import CTA from "@sections/CTA";

/* Mobile (pure static) */
import AboutMeMobile from "@sections/AboutMeMobile";
import WorksMobile from "@sections/WorksMobile";
import ServicesMobile from "@sections/ServicesMobile";

import ProjectsSidebar from "@components/ProjectsSidebar";
import SectionNav from "@components/SectionNav";

export default function HomeScreen() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const isMobile = useIsMobile();
    const svgLineRef = useRef(null);
    const location = useLocation();
    const lenis = useLenis();

    useEffect(() => {
        const targetId = location.state?.scrollTo;
        if (!targetId) return;
        const timer = setTimeout(() => {
            if (targetId === 'home') {
                if (lenis) lenis.scrollTo(0);
                else window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            const el = document.getElementById(targetId);
            if (el) {
                if (lenis) lenis.scrollTo(el, { offset: -64 });
                else el.scrollIntoView({ behavior: 'smooth' });
            }
        }, 120);
        return () => clearTimeout(timer);
    }, [location.state, lenis]);

    useGSAP(() => {
        if (isMobile || !svgLineRef.current) return;

        // Pin the 200vh line SVG during Works pin, then let it scroll down to Services
        ScrollTrigger.create({
            trigger: ".fd-works",
            start: "top top",
            end: () => `+=${window.innerHeight * 2.0}`,
            pin: svgLineRef.current,
            pinSpacing: false,
            invalidateOnRefresh: true,
            refreshPriority: -1,
        });

        // Pin the 200vh line SVG again during Services pin
        ScrollTrigger.create({
            trigger: ".fd-services",
            start: "top top",
            end: () => `+=${window.innerHeight * 5.0}`,
            pin: svgLineRef.current,
            pinSpacing: false,
            invalidateOnRefresh: true,
            refreshPriority: -1,
        });

        ScrollTrigger.refresh();
    }, { dependencies: [isMobile] });

    return (
        <>
            <main>
                <HeroScreen />
                <ExperienceProcess />

                {isMobile ? <AboutMeMobile /> : <AboutMe />}
                <div
                    className="home-works-services-wrapper"
                    style={{
                        position: 'relative',
                        backgroundColor: 'var(--bg-inverted-color, #f9f9fb)',
                        overflow: 'hidden',
                        zIndex: 10,
                    }}
                >
                    <img
                        ref={svgLineRef}
                        src="/scene/line.svg"
                        alt=""
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '100%',
                            height: '200vh',
                            objectFit: 'cover',
                            objectPosition: 'top center',
                            zIndex: 0,
                            pointerEvents: 'none',
                            opacity: 0.15,
                        }}
                    />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        {isMobile
                            ? <WorksMobile onOpenProjectsModal={() => setIsSidebarOpen(true)} />
                            : <Works onOpenProjectsModal={() => setIsSidebarOpen(true)} />
                        }
                        {isMobile ? <ServicesMobile /> : <Services />}
                    </div>
                </div>

                <CTA />
            </main>
            <SectionNav />
            <ProjectsSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </>
    );
}
