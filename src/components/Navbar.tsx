import { ShieldCheck, Search, ShieldAlert, BarChart3, Globe, Lock, MessageSquare, ClipboardList, Sun, Moon, Folder } from 'lucide-react';
import { translations } from '../data/translations';
import type { Locale } from '../data/translations';

interface NavbarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    language: Locale;
    setLanguage: (lang: Locale) => void;
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
}

export default function Navbar({ activeTab, setActiveTab, language, setLanguage, theme, setTheme }: NavbarProps) {
    const t = translations[language];

    const navItems = [
        { id: 'overview', label: t.navOverview, icon: Globe },
        { id: 'search', label: t.navSearch, icon: Search },
        { id: 'report', label: t.navReport, icon: ShieldAlert },
        { id: 'tue', label: t.navTue, icon: Lock },
        { id: 'consult', label: t.navConsult, icon: MessageSquare },
        { id: 'quiz', label: t.navQuiz, icon: ClipboardList },
        { id: 'analytics', label: t.navAnalytics, icon: BarChart3 },
        { id: 'portfolio', label: 'Projects', icon: Folder },
    ];

    return (
        <header className="glass-panel pulse-border" style={{
            margin: '20px 24px',
            padding: '16px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '16px',
            position: 'sticky',
            top: '20px',
            zIndex: 100,
            flexWrap: 'wrap',
            gap: '16px',
        }}>
            {/* Brand Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    borderRadius: '10px',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: '0 0 10px rgba(56, 189, 248, 0.15)'
                }}>
                    <ShieldCheck style={{ width: '22px', height: '22px', color: 'var(--color-sage)' }} />
                </div>
                <div>
                    <h1 style={{
                        fontSize: '18px',
                        margin: 0,
                        lineHeight: 1.1,
                        letterSpacing: '0.5px',
                        fontWeight: 800,
                        background: 'linear-gradient(to right, var(--text-heading), var(--color-primary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        {t.logo}
                    </h1>
                    <span style={{ fontSize: '11px', color: 'var(--color-slate-600)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {t.subtitle}
                    </span>
                </div>
            </div>

            {/* Navigation Tabs */}
            <nav style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`glass-button ${isActive ? 'active' : ''}`}
                            style={{
                                fontSize: '13px',
                                padding: '6px 12px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                            }}
                        >
                            <Icon style={{ width: '14px', height: '14px' }} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            {/* Language Picker & System Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {/* Theme Toggle Button */}
                <button
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    className="glass-button"
                    style={{
                        padding: '6px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        width: '32px',
                        height: '32px',
                        border: '1px solid var(--glass-border)',
                        background: 'var(--primitive-neutral-50)',
                    }}
                    title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                >
                    {theme === 'light' ? (
                        <Moon style={{ width: '16px', height: '16px', color: 'var(--text-heading)' }} />
                    ) : (
                        <Sun style={{ width: '16px', height: '16px', color: '#eab308' }} />
                    )}
                </button>

                {/* Language Picker Pillbox */}
                <div style={{
                    display: 'flex',
                    gap: '2px',
                    background: 'var(--primitive-neutral-200)',
                    padding: '3px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                }}>
                    {(['en', 'hi', 'ta'] as Locale[]).map((lang) => (
                        <button
                            key={lang}
                            onClick={() => setLanguage(lang)}
                            style={{
                                fontSize: '11px',
                                padding: '3px 8px',
                                borderRadius: '6px',
                                border: 'none',
                                cursor: 'pointer',
                                background: language === lang ? 'rgba(45, 212, 191, 0.12)' : 'transparent',
                                color: language === lang ? 'var(--color-teal)' : 'var(--color-slate-400)',
                                fontWeight: language === lang ? 700 : 500,
                                transition: 'all 0.15s ease',
                                outline: 'none',
                            }}
                        >
                            {lang.toUpperCase()}
                        </button>
                    ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-sage-dark)',
                        boxShadow: '0 0 8px var(--color-sage)',
                    }} />
                    <span style={{
                        fontSize: '12px',
                        fontWeight: 600,
                        color: 'var(--color-sage)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        fontFamily: 'var(--font-heading)'
                    }}>
                        {t.nodeActive}
                    </span>
                </div>
            </div>
        </header>
    );
}
