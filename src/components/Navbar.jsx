import { useState, useEffect, useRef } from 'react';
import { FaTimes, FaBars, FaChevronDown, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import '../assets/styles/navbar.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showCenterLogo, setShowCenterLogo] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const lenis = useLenis();
    const navRef = useRef(null);

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setIsScrolled(y > 50);
            if (!isHome) {
                setShowCenterLogo(true);
            } else if (window.innerWidth <= 768) {
                setShowCenterLogo(y >= window.innerHeight * 0.18);
            } else if (y < 4) {
                setShowCenterLogo(false);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setLangOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setLangOpen(false);
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const closeMenu = () => {
        setIsOpen(false);
        setLangOpen(false);
    };

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        if (typeof document !== 'undefined') {
            document.documentElement.lang = lang;
        }
        closeMenu();
    };

    const handleBrandClick = (e) => {
        closeMenu();
        if (isHome) {
            e.preventDefault();
            if (lenis) lenis.scrollTo(0);
            else window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <nav ref={navRef} className={`nav-letta ${isScrolled ? 'scrolled' : 'glass-panel'}`}>
            <div className="nav-letta-container">
                {/* LEFT: Pages Navigation (no numbering) */}
                <div className={`nav-letta-left ${isOpen ? 'open' : ''}`}>
                    <ul className="nav-letta-links">
                        <li className="nav-letta-item">
                            <Link
                                to="/"
                                onClick={handleBrandClick}
                                className={`nav-page-link ${isHome ? 'active' : ''}`}
                            >
                                {t("navbar.home", "Inicio")}
                            </Link>
                        </li>
                        <li className="nav-letta-item">
                            <Link
                                to="/infrastructure"
                                onClick={closeMenu}
                                className={`nav-page-link ${location.pathname === '/infrastructure' ? 'active' : ''}`}
                            >
                                {t("navbar.infrastructure", "Infraestructura")}
                            </Link>
                        </li>
                        <li className="nav-letta-item">
                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className={`nav-page-link ${location.pathname === '/contact' ? 'active' : ''}`}
                            >
                                {t("navbar.contact", "Contacto")}
                            </Link>
                        </li>
                    </ul>

                    {/* Mobile-only socials, Otterly & CV inside drawer */}
                    <div className="nav-letta-mobile-actions">
                        <div className="nav-mobile-socials">
                            <a href="https://github.com/Ferchoch0" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                                <FaGithub /> GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/fernando-d-delvalle/" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                                <FaLinkedin /> LinkedIn
                            </a>
                            <a href="https://otter-ly.netlify.app/" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                                Otterly <FiArrowUpRight />
                            </a>
                        </div>
                        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="btn-letta solid">
                            {t("navbar.resume", "Currículum")}
                        </a>
                    </div>
                </div>

                {/* CENTER: PORTFOLIO Logo rising from Hero */}
                <div className="nav-letta-brand-wrap">
                    <Link
                        to="/"
                        onClick={handleBrandClick}
                        className={`nav-letta-logo ${showCenterLogo ? 'is-visible' : ''}`}
                        aria-label="Fernando Delvalle - Portfolio"
                    >
                        PORTFOLIO
                    </Link>
                </div>

                {/* RIGHT: Socials, Borderless Language, Full-Height Resume */}
                <div className="nav-letta-actions">
                    <a
                        href="https://github.com/Ferchoch0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link-icon"
                        aria-label="GitHub"
                    >
                        <FaGithub />
                        <span className="action-link-text">GitHub</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/fernando-d-delvalle/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link-icon"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin />
                        <span className="action-link-text">LinkedIn</span>
                    </a>

                    <div className={`nav-lang-wrap ${langOpen ? 'dropdown-open' : ''}`}>
                        <button
                            type="button"
                            className="nav-dropdown-trigger"
                            onClick={() => setLangOpen((prev) => !prev)}
                            aria-expanded={langOpen}
                            aria-label="Cambiar idioma"
                        >
                            {i18n.language.slice(0, 2).toUpperCase()} <FaChevronDown className="chevron" />
                        </button>

                        <div className="nav-letta-dropdown lang-dropdown">
                            <button type="button" onClick={() => changeLanguage('es')} className="dropdown-panel-item">
                                ES · Español
                            </button>
                            <button type="button" onClick={() => changeLanguage('en')} className="dropdown-panel-item">
                                EN · English
                            </button>
                            <button type="button" onClick={() => changeLanguage('it')} className="dropdown-panel-item">
                                IT · Italiano
                            </button>
                        </div>
                    </div>

                    <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn-letta solid">
                        {t("navbar.resume", "Currículum")}
                    </a>

                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
}
