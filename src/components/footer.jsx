import '../assets/styles/footer.css';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLenis } from 'lenis/react';

export default function FooterScreen() {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const lenis = useLenis();

    const handleSectionNav = (e, sectionId) => {
        e.preventDefault();
        if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: sectionId } });
            return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
            if (lenis) {
                lenis.scrollTo(el, { offset: -64 });
            } else {
                el.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <footer className="fd-footer">
            <div className="fd-footer--container">
                <div className="fd-footer--left">
                    <span className="fd-footer--logo">FD</span>
                    <span className="fd-footer--separator">|</span>
                    <span className="fd-footer--copyright">
                        © {new Date().getFullYear()} Fernando Delvalle
                    </span>
                </div>

                <div className="fd-footer--right">
                    <a href="/#works" onClick={(e) => handleSectionNav(e, 'works')} className="fd-footer--link">
                        {t("navbar.works", "Proyectos")}
                    </a>
                    <a href="/#about" onClick={(e) => handleSectionNav(e, 'about')} className="fd-footer--link">
                        {t("navbar.about", "Sobre Mí")}
                    </a>
                    <Link to="/contact" className="fd-footer--link">
                        {t("navbar.contact", "Contacto")}
                    </Link>
                    <a href="https://www.linkedin.com/in/fernando-d-delvalle/" target="_blank" rel="noopener noreferrer" className="fd-footer--link">
                        LinkedIn
                    </a>
                    <a href="https://github.com/Ferchoch0" target="_blank" rel="noopener noreferrer" className="fd-footer--link">
                        GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
}
