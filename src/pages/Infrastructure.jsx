import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    FaArrowLeft,
    FaServer,
    FaNodeJs,
    FaPhp,
    FaPython,
    FaDiscord,
    FaShieldAlt,
    FaUsers,
    FaMapMarkerAlt,
    FaCalculator,
    FaChartBar,
    FaUserShield,
    FaPowerOff,
    FaTerminal,
    FaSyncAlt,
    FaBell,
    FaWifi,
    FaCloudDownloadAlt,
    FaRobot,
    FaCogs,
    FaBrain,
    FaTelegram,
} from 'react-icons/fa';
import { SiNginx, SiCloudflare, SiUbuntu, SiN8N } from 'react-icons/si';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../assets/styles/infrastructure.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Infrastructure() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const containerRef = useRef(null);
    const horizontalRef = useRef(null);
    const wrapRef = useRef(null);
    const [activeTermLine, setActiveTermLine] = useState(0);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.scrollTo(0, 0);
        }
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTermLine((prev) => (prev + 1) % 6);
        }, 2200);
        return () => clearInterval(interval);
    }, []);

    useGSAP(() => {
        if (typeof window === 'undefined') return;
        const wrap = wrapRef.current;
        if (!wrap) return;

        const mm = gsap.matchMedia();

        /* Hero entrance */
        const heroTl = gsap.timeline({ delay: 0.15 });
        heroTl
            .from('.fd-infra--hero-label', { y: 30, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' })
            .from('.fd-infra--hero-heading span', { y: 80, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' }, '-=0.25')
            .from('.fd-infra--hero-desc', { y: 24, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' }, '-=0.35')
            .from('.fd-infra--hero-tech', { scale: 0.8, opacity: 0, stagger: 0.04, duration: 0.3, ease: 'back.out(1.7)', clearProps: 'transform,opacity' }, '-=0.25')
            .from('.fd-infra--scroll-cue', { y: 16, opacity: 0, duration: 0.4, clearProps: 'transform,opacity' }, '-=0.2');

        /* Horizontal scroll ONLY on desktop (> 1024px) */
        mm.add('(min-width: 1025px)', () => {
            const scrollAmount = wrap.scrollWidth - window.innerWidth;
            const scrollTween = gsap.to(wrap, {
                x: -scrollAmount,
                ease: 'none',
                scrollTrigger: {
                    trigger: horizontalRef.current,
                    pin: true,
                    start: 'top top',
                    end: `+=${scrollAmount}`,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            gsap.utils.toArray('.fd-infra--section').forEach((section, i) => {
                if (i === 0) return;
                const els = section.querySelectorAll('[data-anim]');
                gsap.fromTo(
                    els,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        stagger: 0.1,
                        duration: 0.7,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            containerAnimation: scrollTween,
                            start: 'left 85%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            });
        });

        return () => mm.revert();
    }, { scope: containerRef });

    const TERM_LINES = [
        { cmd: '$ systemctl status otterly-stack.service', color: '' },
        { cmd: '● otterly-stack.service — Active (running)', color: 'green' },
        { cmd: '$ cloudflared tunnel run production', color: '' },
        { cmd: 'INF Connection f9a2… registered connIndex=0', color: 'blue' },
        { cmd: '$ tail -f /var/log/nginx/access.log', color: '' },
        { cmd: '192.168.1.5 — "GET /api/health" 200 OK', color: 'dimmed' },
    ];

    return (
        <div className="fd-infra" ref={containerRef}>
            <button type="button" onClick={() => navigate('/')} className="fd-infra--back">
                <FaArrowLeft /> <span>{t('works.goBack', 'Volver')}</span>
            </button>

            {/* ═══ HERO ═══ */}
            <section className="fd-infra--hero">
                <div className="fd-infra--hero-inner">
                    <span className="fd-infra--hero-label">{t('infra.hero.label', 'Proyecto Personal · DevOps')}</span>
                    <h1 className="fd-infra--hero-heading">
                        <span>{t('infra.hero.heading1', 'Monté mi propia')}</span>
                        <span>{t('infra.hero.heading2', 'Infraestructura')}</span>
                    </h1>
                    <p className="fd-infra--hero-desc">
                        {t('infra.hero.desc', 'Diseñé y configuré un servidor dedicado con Ubuntu para mi equipo de desarrollo en Otterly. APIs, automatizaciones, portal interno y demos a clientes — todo bajo mi gestión.')}
                    </p>
                    <div className="fd-infra--hero-techs">
                        <span className="fd-infra--hero-tech"><SiUbuntu /> Ubuntu</span>
                        <span className="fd-infra--hero-tech"><FaNodeJs /> Node.js</span>
                        <span className="fd-infra--hero-tech"><FaPhp /> PHP</span>
                        <span className="fd-infra--hero-tech"><FaPython /> Python</span>
                        <span className="fd-infra--hero-tech"><SiN8N /> n8n</span>
                        <span className="fd-infra--hero-tech"><SiNginx /> Nginx</span>
                        <span className="fd-infra--hero-tech"><SiCloudflare /> Cloudflare</span>
                        <span className="fd-infra--hero-tech"><FaDiscord /> Discord</span>
                    </div>
                    <div className="fd-infra--scroll-cue">
                        <span>Scroll</span>
                        <div className="fd-infra--scroll-line" />
                    </div>
                </div>
            </section>

            {/* ═══ HORIZONTAL (Desktop) / VERTICAL STACK (Mobile) ═══ */}
            <div className="fd-infra--horizontal" ref={horizontalRef}>
                <div className="fd-infra--wrap" ref={wrapRef}>

                    {/* ── S1: El Núcleo ── */}
                    <div className="fd-infra--section fd-infra--section-dark">
                        <div className="fd-infra--s1-layout">
                            <div className="fd-infra--s1-left" data-anim>
                                <span className="fd-infra--section-num">01</span>
                                <h2 className="fd-infra--section-heading">{t('infra.s1.title', 'El Núcleo')}</h2>
                                <p className="fd-infra--section-text">
                                    {t('infra.s1.desc', 'Armé un ecosistema donde conviven múltiples servicios. Configuré cada API, conecté todo con Nginx como reverse proxy y lo expuse al mundo vía Cloudflare Tunnels.')}
                                </p>
                                <div className="fd-infra--s1-services">
                                    <div className="fd-infra--s1-svc" data-anim><FaNodeJs className="ico node" /><div><strong>Node.js APIs</strong><small>{t('infra.s1.node', 'Backend propio')}</small></div></div>
                                    <div className="fd-infra--s1-svc" data-anim><FaPhp className="ico php" /><div><strong>PHP APIs</strong><small>{t('infra.s1.php', 'Servicios integrados')}</small></div></div>
                                    <div className="fd-infra--s1-svc" data-anim><FaPython className="ico python" /><div><strong>Python Scripts</strong><small>{t('infra.s1.python', 'Automatizaciones propias')}</small></div></div>
                                    <div className="fd-infra--s1-svc" data-anim><SiN8N className="ico n8n" /><div><strong>n8n Flows</strong><small>{t('infra.s1.n8n', 'Workflows diseñados a medida')}</small></div></div>
                                </div>
                            </div>
                            <div className="fd-infra--s1-right" data-anim>
                                <div className="fd-infra--orbit">
                                    <div className="fd-infra--orbit-core"><FaServer /><span>Ubuntu<br/>Server</span></div>
                                    <div className="fd-infra--orbit-ring">
                                        <div className="fd-infra--orbit-node" style={{ '--i': 0 }}><SiNginx /></div>
                                        <div className="fd-infra--orbit-node" style={{ '--i': 1 }}><SiCloudflare /></div>
                                        <div className="fd-infra--orbit-node" style={{ '--i': 2 }}><FaShieldAlt /></div>
                                        <div className="fd-infra--orbit-node" style={{ '--i': 3 }}><FaCloudDownloadAlt /></div>
                                    </div>
                                    <div className="fd-infra--orbit-ring fd-infra--orbit-ring-outer">
                                        <div className="fd-infra--orbit-node-sm" style={{ '--i': 0 }}><FaNodeJs /></div>
                                        <div className="fd-infra--orbit-node-sm" style={{ '--i': 1 }}><FaPhp /></div>
                                        <div className="fd-infra--orbit-node-sm" style={{ '--i': 2 }}><FaPython /></div>
                                        <div className="fd-infra--orbit-node-sm" style={{ '--i': 3 }}><SiN8N /></div>
                                        <div className="fd-infra--orbit-node-sm" style={{ '--i': 4 }}><FaDiscord /></div>
                                        <div className="fd-infra--orbit-node-sm" style={{ '--i': 5 }}><FaWifi /></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── S2: Otterly Portal ── */}
                    <div className="fd-infra--section fd-infra--section-light">
                        <div className="fd-infra--s2-layout">
                            <div className="fd-infra--s2-scene" data-anim>
                                <img src="/works/infraestructure/portal-1.png" alt="Otterly Portal" className="fd-infra--s2-img" loading="lazy" />
                            </div>
                            <div className="fd-infra--s2-text" data-anim>
                                <span className="fd-infra--section-num">02</span>
                                <h2 className="fd-infra--section-heading">Otterly<br/>Portal</h2>
                                <p className="fd-infra--section-text">
                                    {t('infra.s2.desc', 'Desarrollé un portal web completo con sistema de permisos por rol. Desde ahí mi equipo monitorea servicios, accede a bases de datos y gestiona Nginx en tiempo real.')}
                                </p>
                                <div className="fd-infra--s2-features">
                                    <span><FaTerminal /> {t('infra.s2.f1', 'Logs en tiempo real')}</span>
                                    <span><FaSyncAlt /> {t('infra.s2.f2', 'Estado de servicios')}</span>
                                    <span><FaServer /> {t('infra.s2.f3', 'Gestión Nginx')}</span>
                                    <span><FaUsers /> {t('infra.s2.f4', 'Equipo online')}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── S3: Herramientas de Negocio ── */}
                    <div className="fd-infra--section fd-infra--section-dark">
                        <div className="fd-infra--s3-layout">
                            <div className="fd-infra--s3-header" data-anim>
                                <span className="fd-infra--section-num">03</span>
                                <h2 className="fd-infra--section-heading">{t('infra.s3.title', 'Herramientas de Negocio')}</h2>
                                <p className="fd-infra--section-text">
                                    {t('infra.s3.desc', 'Además de lo técnico, integré herramientas de negocio para que el equipo de ventas trabaje desde el mismo portal sin depender de software externo.')}
                                </p>
                            </div>
                            <div className="fd-infra--s3-grid">
                                <div className="fd-infra--s3-cards-col">
                                    <div className="fd-infra--s3-card" data-anim>
                                        <FaMapMarkerAlt className="fd-infra--s3-ico" />
                                        <h4>{t('infra.s3.c1_title', 'Lead Scraper')}</h4>
                                        <p>{t('infra.s3.c1_desc', 'Construí un scraper que conecta con Google Maps para prospección automática, guardando leads en la BD con seguimiento.')}</p>
                                    </div>
                                    <div className="fd-infra--s3-card" data-anim>
                                        <FaCalculator className="fd-infra--s3-ico" />
                                        <h4>{t('infra.s3.c2_title', 'Calculadora')}</h4>
                                        <p>{t('infra.s3.c2_desc', 'Implementé una calculadora rápida para armar presupuestos según las referencias del cliente.')}</p>
                                    </div>
                                    <div className="fd-infra--s3-card" data-anim>
                                        <FaChartBar className="fd-infra--s3-ico" />
                                        <h4>{t('infra.s3.c3_title', 'CRM Interno')}</h4>
                                        <p>{t('infra.s3.c3_desc', 'Diseñé un flujo de estados para cada prospecto: contactado, interesado, cliente o descartado.')}</p>
                                    </div>
                                    <div className="fd-infra--s3-card" data-anim>
                                        <FaUserShield className="fd-infra--s3-ico" />
                                        <h4>{t('infra.s3.c4_title', 'Roles y Permisos')}</h4>
                                        <p>{t('infra.s3.c4_desc', 'Configuré permisos granulares: los devs acceden a servers y logs, ventas solo ve el CRM y la calculadora.')}</p>
                                    </div>
                                </div>
                                <div className="fd-infra--s3-showcase" data-anim>
                                    <img src="/works/infraestructure/marketing.png" alt="Marketing Dashboard" className="fd-infra--s3-showcase-img" loading="lazy" />
                                    <div className="fd-infra--s3-showcase-caption">
                                        <span>{t('infra.s3.caption', 'Marketing & Leads Dashboard')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── S4: Auto-Recovery ── */}
                    <div className="fd-infra--section fd-infra--section-light">
                        <div className="fd-infra--s4-layout">
                            <div className="fd-infra--s4-left" data-anim>
                                <span className="fd-infra--section-num">04</span>
                                <h2 className="fd-infra--section-heading">Auto-Recovery<br/>&amp; Control</h2>
                                <div className="fd-infra--s4-features">
                                    <div className="fd-infra--s4-feat" data-anim>
                                        <FaPowerOff className="fd-infra--s4-feat-ico" />
                                        <div><strong>Wake-on-LAN</strong><p>{t('infra.s4.f1', 'Encendido remoto configurado desde cualquier lugar')}</p></div>
                                    </div>
                                    <div className="fd-infra--s4-feat" data-anim>
                                        <FaSyncAlt className="fd-infra--s4-feat-ico" />
                                        <div><strong>Auto-start</strong><p>{t('infra.s4.f2', 'Scripts que levantan todos los servicios al arrancar')}</p></div>
                                    </div>
                                    <div className="fd-infra--s4-feat" data-anim>
                                        <FaTerminal className="fd-infra--s4-feat-ico" />
                                        <div><strong>{t('infra.s4.f3_title', 'Sin SSH')}</strong><p>{t('infra.s4.f3', 'El equipo reinicia y lee logs directo desde el portal')}</p></div>
                                    </div>
                                </div>
                            </div>
                            <div className="fd-infra--s4-right" data-anim>
                                <div className="fd-infra--terminal">
                                    <div className="fd-infra--term-bar">
                                        <span className="dot r"></span><span className="dot y"></span><span className="dot g"></span>
                                        <span className="fd-infra--term-title">otterly@server ~</span>
                                    </div>
                                    <div className="fd-infra--term-body">
                                        {TERM_LINES.map((line, i) => (
                                            <p key={i} className={`fd-infra--term-line ${line.color} ${i <= activeTermLine ? 'visible' : ''}`}>
                                                {line.cmd}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <div className="fd-infra--s4-float fd-infra--s4-f2"><FaBell /> 0 alerts</div>
                            </div>
                        </div>
                    </div>

                    {/* ── S5: Discord ── */}
                    <div className="fd-infra--section fd-infra--section-dark">
                        <div className="fd-infra--s5-layout">
                            <div className="fd-infra--s5-left" data-anim>
                                <span className="fd-infra--section-num">05</span>
                                <h2 className="fd-infra--section-heading">{t('infra.s5.title1', 'Sincronía')}<br/>Discord</h2>
                                <p className="fd-infra--section-text">
                                    {t('infra.s5.desc', 'Conecté el servidor con Discord mediante bots propios. Cada deploy, alerta o lead nuevo dispara una notificación instantánea para mantener al equipo sincronizado.')}
                                </p>
                                <div className="fd-infra--s5-alerts">
                                    <div className="fd-infra--s5-alert" data-anim><FaBell className="ico-alert" /> {t('infra.s5.a1', 'Nuevo prospecto guardado')}</div>
                                    <div className="fd-infra--s5-alert" data-anim><FaSyncAlt className="ico-alert" /> {t('infra.s5.a2', 'Deploy completado')}</div>
                                    <div className="fd-infra--s5-alert" data-anim><FaPowerOff className="ico-alert" /> {t('infra.s5.a3', 'Server encendido')}</div>
                                </div>
                            </div>
                            <div className="fd-infra--s5-right" data-anim>
                                <div className="fd-infra--s5-scene">
                                    <img src="/works/infraestructure/discord.png" alt="Otterly Discord" className="fd-infra--s5-card" loading="lazy" />
                                    <img src="/works/infraestructure/mensaje_ds.png" alt="Bot Notification" className="fd-infra--s5-notif" loading="lazy" />
                                    <div className="fd-infra--s5-glow"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── S6: OpenClaw ── */}
                    <div className="fd-infra--section fd-infra--section-light fd-infra--section-final">
                        <div className="fd-infra--s6-layout">
                            <div className="fd-infra--s6-left" data-anim>
                                <span className="fd-infra--section-num">06</span>
                                <h2 className="fd-infra--section-heading">{t('infra.s6.title1', 'Soporte')}<br/>{t('infra.s6.title2', 'Multiagente')}</h2>
                                <p className="fd-infra--section-text">
                                    {t('infra.s6.desc', 'Integré OpenClaw como capa de inteligencia operativa. Agentes autónomos que resuelven tareas técnicas que el portal no cubre — deploys complejos, diagnósticos, migraciones y mantenimiento — controlados de forma remota vía Telegram.')}
                                </p>
                                <div className="fd-infra--s6-capabilities">
                                    <div className="fd-infra--s6-cap" data-anim>
                                        <FaRobot className="fd-infra--s6-cap-ico" />
                                        <div><strong>{t('infra.s6.c1_title', 'Agentes Autónomos')}</strong><p>{t('infra.s6.c1_desc', 'Ejecutan tareas complejas sin supervisión directa')}</p></div>
                                    </div>
                                    <div className="fd-infra--s6-cap" data-anim>
                                        <FaCogs className="fd-infra--s6-cap-ico" />
                                        <div><strong>{t('infra.s6.c2_title', 'Operaciones Técnicas')}</strong><p>{t('infra.s6.c2_desc', 'Diagnósticos, rollbacks y hotfixes automatizados')}</p></div>
                                    </div>
                                    <div className="fd-infra--s6-cap" data-anim>
                                        <FaTelegram className="fd-infra--s6-cap-ico" />
                                        <div><strong>{t('infra.s6.c3_title', 'Control por Telegram')}</strong><p>{t('infra.s6.c3_desc', 'Acceso remoto inmediato y ejecución de comandos vía chat')}</p></div>
                                    </div>
                                </div>
                            </div>
                            <div className="fd-infra--s6-right" data-anim>
                                <div className="fd-infra--s6-scene">
                                    <div className="fd-infra--s6-glow"></div>
                                    <img src="/openclaw.png" alt="OpenClaw Multi-Agent" className="fd-infra--s6-img" loading="lazy" />
                                    <div className="fd-infra--s6-agents">
                                        <div className="fd-infra--s6-agent-badge"><FaRobot /> deploy-agent</div>
                                        <div className="fd-infra--s6-agent-badge"><FaCogs /> diag-agent</div>
                                        <div className="fd-infra--s6-agent-badge"><FaBrain /> ops-agent</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
