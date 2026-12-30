import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import '@styles/experience-process.css';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceProcess() {
    const sectionRef = useRef(null);
    const { t } = useTranslation();

    const experienceItems = [
        {
            period: t('expProcess.exp.0.period', 'Dic 2025 – Actualidad'),
            role: t('expProcess.exp.0.role', 'Desarrollador & Soporte IT'),
            company: 'Copicha SRL',
            current: true,
        },
        {
            period: t('expProcess.exp.1.period', '2024 – Actualidad'),
            role: t('expProcess.exp.1.role', 'FullStack & Tech Lead'),
            company: 'Otterly · Freelance',
            current: true,
        },
        {
            period: '2021',
            role: t('expProcess.exp.2.role', 'Mentor Técnico'),
            company: 'Oracle',
            current: false,
        },
        {
            period: '2019 – 2021',
            role: t('expProcess.exp.3.role', 'Pasante de Desarrollo'),
            company: 'Oracle',
            current: false,
        },
    ];

    const processSteps = [
        {
            key: 'discovery',
            title: t('expProcess.process.0.title', 'Descubrimiento'),
            desc: t('expProcess.process.0.desc', 'Relevamiento del problema, objetivos de negocio y alcance real.'),
        },
        {
            key: 'architecture',
            title: t('expProcess.process.1.title', 'Arquitectura'),
            desc: t('expProcess.process.1.desc', 'Definición de stack, base de datos, flujos y diseño de interfaz.'),
        },
        {
            key: 'development',
            title: t('expProcess.process.2.title', 'Desarrollo'),
            desc: t('expProcess.process.2.desc', 'Construcción Full Stack iterativa con entregas parciales verificables.'),
        },
        {
            key: 'deploy',
            title: t('expProcess.process.3.title', 'Deploy & Infra'),
            desc: t('expProcess.process.3.desc', 'Puesta en producción, servidor, seguridad y monitoreo activo.'),
        },
        {
            key: 'evolution',
            title: t('expProcess.process.4.title', 'Evolución'),
            desc: t('expProcess.process.4.desc', 'Soporte continuo, optimización y nuevas funcionalidades.'),
        },
    ];

    useGSAP(() => {
        if (typeof window === 'undefined') return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                once: true,
            },
        });

        tl.from('.fd-ep--exp-item', {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
        })
            .from('.fd-ep--thread-line', {
                scaleX: 0,
                duration: 0.75,
                ease: 'power3.out',
                clearProps: 'transform',
            }, '-=0.35')
            .from('.fd-ep--step', {
                y: 16,
                opacity: 0,
                duration: 0.45,
                stagger: 0.09,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
            }, '-=0.55');
    }, { scope: sectionRef });

    return (
        <section className="fd-ep" id="experience-process" ref={sectionRef} aria-label="Experiencia y Proceso">
            <div className="fd-ep--grid">
                {/* ── LEFT 30%: EXPERIENCIA (del CV) ── */}
                <div className="fd-ep--exp">
                    <header className="fd-ep--header">
                        <h2 className="fd-ep--title">{t('expProcess.expTitle', 'Experiencia')}</h2>
                    </header>

                    <ul className="fd-ep--exp-list">
                        {experienceItems.map((item, idx) => (
                            <li key={idx} className={`fd-ep--exp-item ${item.current ? 'is-current' : ''}`}>
                                <div className="fd-ep--exp-top">
                                    <strong className="fd-ep--exp-role">{item.role}</strong>
                                    <span className="fd-ep--exp-period">{item.period}</span>
                                </div>
                                <span className="fd-ep--exp-company">{item.company}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ── RIGHT 70%: MI PROCESO (End-to-End conectado por un hilo) ── */}
                <div className="fd-ep--process">
                    <header className="fd-ep--header">
                        <h2 className="fd-ep--title">{t('expProcess.processTitle', 'Mi Proceso')}</h2>
                    </header>

                    <div className="fd-ep--thread-wrap">
                        <div className="fd-ep--thread-line" aria-hidden="true" />
                        <ul className="fd-ep--steps">
                            {processSteps.map((step) => (
                                <li key={step.key} className="fd-ep--step">
                                    <div className="fd-ep--step-marker" aria-hidden="true">
                                        <svg
                                            className="fd-ep--step-star"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M12 1C12.4 7.4 16.6 11.6 23 12C16.6 12.4 12.4 16.6 12 23C11.6 16.6 7.4 12.4 1 12C7.4 11.6 11.6 7.4 12 1Z" />
                                        </svg>
                                    </div>
                                    <div className="fd-ep--step-content">
                                        <h3 className="fd-ep--step-title">{step.title}</h3>
                                        <p className="fd-ep--step-desc">{step.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
