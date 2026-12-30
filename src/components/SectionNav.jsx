import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLenis } from 'lenis/react';
import { FiArrowUpRight } from 'react-icons/fi';
import '@styles/section-nav.css';

const SECTIONS = [
  { id: 'home', labelKey: 'navbar.home', fallback: 'Inicio' },
  { id: 'about', labelKey: 'navbar.about', fallback: 'Sobre Mí' },
  { id: 'works', labelKey: 'navbar.works', fallback: 'Proyectos' },
  { id: 'services', labelKey: 'navbar.services', fallback: 'Servicios' },
  { id: 'contact', labelKey: 'navbar.contact', fallback: 'Contacto' },
];

export default function SectionNav() {
  const { t } = useTranslation();
  const lenis = useLenis();
  const [activeId, setActiveId] = useState('home');
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const y = window.scrollY;
      setInHero(y < window.innerHeight * 0.55);

      const viewportMid = window.innerHeight * 0.4;
      let current = 'home';
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (id) => {
    if (id === 'home') {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      className={`fd-section-nav ${inHero ? 'is-hero-open' : 'is-scrolled'}`}
      aria-label="Navegación de secciones"
    >
      <div className="fd-section-nav--body">
        <div className="fd-section-nav--track" aria-hidden="true" />
        <ul className="fd-section-nav--list">
          {SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <li key={sec.id} className="fd-section-nav--item">
                <button
                  type="button"
                  onClick={() => scrollTo(sec.id)}
                  className={`fd-section-nav--btn ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className="fd-section-nav--meta">
                    <span className="fd-section-nav--label">
                      {t(sec.labelKey, sec.fallback)}
                    </span>
                  </span>
                  <span className="fd-section-nav--tick" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* External Otterly studio link — hides completely when collapsed */}
      <div className="fd-section-nav--ext-wrap">
        <div className="fd-section-nav--divider" role="separator" />
        <a
          href="https://otter-ly.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="fd-section-nav--external"
          aria-label={t('hero.otterlyButton', 'Visitar Otterly')}
        >
          <span className="fd-section-nav--ext-meta">
            <span className="fd-section-nav--ext-tag">STUDIO</span>
            <span className="fd-section-nav--ext-name">Otterly</span>
          </span>
          <span className="fd-section-nav--ext-icon" aria-hidden="true">
            <FiArrowUpRight />
          </span>
        </a>
      </div>
    </aside>
  );
}
