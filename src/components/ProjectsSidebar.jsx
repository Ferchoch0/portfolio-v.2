import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import '@styles/sidebar.css';
import { useProjects } from '../hooks/useProjects';

export default function ProjectsSidebar({ isOpen, onClose }) {
    const { projects } = useProjects();
    const { t } = useTranslation();

    useEffect(() => {
        if (typeof document === 'undefined') return;
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <>
            <div
                className="fd-sidebar-overlay"
                onClick={onClose}
                aria-hidden="true"
            />

            <aside
                className="fd-sidebar-drawer"
                role="dialog"
                aria-modal="true"
                aria-label={t('works.allProjectsIndex', 'Índice de proyectos')}
            >
                <header className="fd-sidebar-header">
                    <h2 className="fd-sidebar-title">
                        {t('works.allProjectsIndex', 'Todos los proyectos')}
                    </h2>
                    <button
                        type="button"
                        className="fd-sidebar-close"
                        onClick={onClose}
                        aria-label={t('works.close', 'Cerrar')}
                    >
                        <FaTimes />
                    </button>
                </header>

                <div className="fd-sidebar-content">
                    <ul className="fd-sidebar-list">
                        {projects.map((proj) => (
                            <li key={proj.key}>
                                <Link
                                    to={`/project/${proj.key}`}
                                    className="fd-sidebar-link"
                                    onClick={onClose}
                                >
                                    <span className="fd-sidebar-name">{proj.title}</span>
                                    <span className="fd-sidebar-year">{proj.year}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
        </>
    );
}
