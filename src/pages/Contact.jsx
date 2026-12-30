import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import emailjs from '@emailjs/browser';
import '@styles/contact-page.css';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID_RECRUITER = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_RECRUITER;
const EMAILJS_TEMPLATE_ID_CLIENT = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_CLIENT;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function ContactScreen() {
    const { t } = useTranslation();
    const [formType, setFormType] = useState(null);
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const pageRef = useRef(null);

    useGSAP(() => {
        if (typeof window === 'undefined') return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.fd-contact-title', { y: 40, opacity: 0, duration: 0.7, clearProps: 'transform,opacity' })
            .from('.fd-contact-subtitle', { y: 20, opacity: 0, duration: 0.6, clearProps: 'transform,opacity' }, '-=0.4')
            .from('.fd-contact-info', { x: -24, opacity: 0, duration: 0.6, clearProps: 'transform,opacity' }, '-=0.3')
            .from('.fd-contact-form-wrapper', { x: 24, opacity: 0, duration: 0.6, clearProps: 'transform,opacity' }, '<');
    }, { scope: pageRef });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        const form = e.target;

        const templateParams = {
            name: form.name.value,
            email: form.email.value,
            message: form.message.value,
            ...(formType === 'recruiter' && {
                company: form.company.value,
                role: form.role.value,
            }),
        };

        try {
            const templateId = formType === 'recruiter' ? EMAILJS_TEMPLATE_ID_RECRUITER : EMAILJS_TEMPLATE_ID_CLIENT;
            await emailjs.send(EMAILJS_SERVICE_ID, templateId, templateParams, EMAILJS_PUBLIC_KEY);
            setStatus('success');
            form.reset();
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    const handleBack = () => {
        setFormType(null);
        setStatus('idle');
    };

    return (
        <main className="fd-contact-page" ref={pageRef}>
            <div className="fd-contact-container">
                <header className="fd-contact-header">
                    <h1
                        className="fd-contact-title"
                        dangerouslySetInnerHTML={{ __html: t('contact.title') }}
                    />
                    <p className="fd-contact-subtitle">
                        {t('contact.subtitle')} <a href="mailto:delvalle.fernando.d@gmail.com">delvalle.fernando.d@gmail.com</a>
                    </p>
                </header>

                <div className="fd-contact-split">
                    {/* Left: Contact Info */}
                    <div className="fd-contact-info">
                        <div className="contact-list">
                            <div className="contact-item">
                                <h3>{t('contact.location')}</h3>
                                <p>{t('contact.locationDesc')}</p>
                            </div>
                            <div className="contact-item">
                                <h3>{t('contact.socials')}</h3>
                                <ul>
                                    <li><a href="https://github.com/Ferchoch0" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                                    <li><a href="https://www.linkedin.com/in/fernando-d-delvalle/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right: Dynamic Selection / Form */}
                    <div className="fd-contact-form-wrapper">
                        {!formType ? (
                            <div className="fd-contact-selection">
                                <h2 className="fd-contact-selection-title">{t('contact.selectTitle')}</h2>
                                <div className="fd-contact-selection-options">
                                    <button type="button" className="fd-contact-choice-btn" onClick={() => setFormType('recruiter')}>
                                        {t('contact.btnRecruiter')}
                                    </button>
                                    <button type="button" className="fd-contact-choice-btn" onClick={() => setFormType('client')}>
                                        {t('contact.btnClient')}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="fd-contact-form-container">
                                <button type="button" className="fd-contact-goback" onClick={handleBack}>
                                    &larr; {t('contact.goBack')}
                                </button>

                                {status === 'success' ? (
                                    <div className="fd-contact-feedback fd-contact-feedback--success">
                                        <p>{t(`contact.${formType}.sent`)}</p>
                                        <button type="button" className="fd-contact-choice-btn" onClick={handleBack}>
                                            {t('contact.sendAnother')}
                                        </button>
                                    </div>
                                ) : (
                                    <form className="fd-contact-form" onSubmit={handleSubmit}>
                                        <div className="form-group">
                                            <label htmlFor="name">{t(`contact.${formType}.name`)}</label>
                                            <input type="text" id="name" name="name" required placeholder={t(`contact.${formType}.namePlh`)} />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">{t(`contact.${formType}.email`)}</label>
                                            <input type="email" id="email" name="email" required placeholder={t(`contact.${formType}.emailPlh`)} />
                                        </div>

                                        {formType === 'recruiter' && (
                                            <div className="form-group fd-contact-row">
                                                <div className="fd-contact-col">
                                                    <label htmlFor="company">{t('contact.recruiter.company')}</label>
                                                    <input type="text" id="company" name="company" required placeholder={t('contact.recruiter.companyPlh')} />
                                                </div>
                                                <div className="fd-contact-col">
                                                    <label htmlFor="role">{t('contact.recruiter.role')}</label>
                                                    <input type="text" id="role" name="role" required placeholder={t('contact.recruiter.rolePlh')} />
                                                </div>
                                            </div>
                                        )}

                                        <div className="form-group">
                                            <label htmlFor="message">{t(`contact.${formType}.message`)}</label>
                                            <textarea id="message" name="message" required placeholder={t(`contact.${formType}.messagePlh`)} rows="4" />
                                        </div>

                                        {status === 'error' && (
                                            <p className="fd-contact-feedback fd-contact-feedback--error">
                                                {t('contact.errorMsg')}
                                            </p>
                                        )}

                                        <button type="submit" className="fd-contact-submit" disabled={status === 'loading'}>
                                            {status === 'loading' ? t('contact.sending') : t(`contact.${formType}.submit`)}
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
