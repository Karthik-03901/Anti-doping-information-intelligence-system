import { Search, ShieldAlert, BarChart3, Database, Shield, Lock, BellRing } from 'lucide-react';
import { translations } from '../data/translations';
import type { Locale } from '../data/translations';

interface HomeHeroProps {
    setActiveTab: (tab: string) => void;
    language: Locale;
}

export default function HomeHero({ setActiveTab, language }: HomeHeroProps) {
    const t = translations[language];

    const stats = [
        { label: 'Completed Doping Controls YTD', value: '142,391', change: '+4.2%' },
        { label: 'Prohibited List Active Compounds', value: '482', change: 'Updated July 2026' },
        { label: 'Anonymous Intel Disclosures Logged', value: '2,910', change: '100% anonymized' },
        { label: 'Secured Data Nodes Status', value: 'Active', change: 'Latency: 14ms' }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', padding: '0 24px' }} className="animate-fade-in">
            {/* INTRO HERO SECTION */}
            <section className="glass-panel" style={{
                padding: '50px 40px',
                textAlign: 'left',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Subtle background glow */}
                <div style={{
                    position: 'absolute',
                    top: '-50px',
                    right: '-50px',
                    width: '250px',
                    height: '250px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%)',
                    pointerEvents: 'none'
                }} />

                <div style={{ maxWidth: '750px', position: 'relative', zIndex: 1 }}>
                    <div className="glass-badge glass-badge-info" style={{ marginBottom: '16px' }}>
                        <Shield style={{ width: '12px', height: '12px' }} />
                        WADA ISII Standards Enforced
                    </div>

                    <h2 style={{
                        fontSize: '36px',
                        lineHeight: '1.2',
                        fontWeight: 800,
                        marginBottom: '16px',
                        letterSpacing: '-1px',
                        background: 'linear-gradient(to right, var(--text-heading), var(--color-sage))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        {t.heroTitle}
                    </h2>

                    <p style={{
                        fontSize: '16px',
                        color: 'var(--color-slate-300)',
                        marginBottom: '24px',
                        lineHeight: '1.6'
                    }}>
                        {t.heroSub}
                    </p>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <button
                            onClick={() => setActiveTab('search')}
                            className="glass-button glass-button-primary"
                            style={{ padding: '12px 24px', fontSize: '15px' }}
                        >
                            <Search style={{ width: '16px', height: '16px' }} />
                            {t.verifyMed}
                        </button>
                        <button
                            onClick={() => setActiveTab('report')}
                            className="glass-button"
                            style={{ padding: '12px 24px', fontSize: '15px' }}
                        >
                            <ShieldAlert style={{ width: '16px', height: '16px' }} />
                            {t.reportViolation}
                        </button>
                    </div>
                </div>
            </section>

            {/* PORTALS GATEWAY CARDS */}
            <section style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '24px'
            }}>
                {/* Portal 1 */}
                <div className="glass-panel glass-panel-hover" style={{ padding: '28px', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ color: 'var(--color-sage)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Database style={{ width: '24px', height: '24px' }} />
                        <h3 style={{ fontSize: '18px', margin: 0 }}>{t.checkerTitle}</h3>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--color-slate-400)', marginBottom: '20px', flexGrow: 1 }}>
                        {t.checkerDesc}
                    </p>
                    <button
                        onClick={() => setActiveTab('search')}
                        className="glass-button"
                        style={{ width: 'fit-content' }}
                    >
                        {t.accessChecker}
                    </button>
                </div>

                {/* Portal 2 */}
                <div className="glass-panel glass-panel-hover" style={{ padding: '28px', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ color: 'var(--color-rose)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Lock style={{ width: '24px', height: '24px' }} />
                        <h3 style={{ fontSize: '18px', margin: 0 }}>{t.whistleblowerTitle}</h3>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--color-slate-400)', marginBottom: '20px', flexGrow: 1 }}>
                        {t.whistleblowerDesc}
                    </p>
                    <button
                        onClick={() => setActiveTab('report')}
                        className="glass-button"
                        style={{ width: 'fit-content' }}
                    >
                        {t.fileDisclosure}
                    </button>
                </div>

                {/* Portal 3 */}
                <div className="glass-panel glass-panel-hover" style={{ padding: '28px', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ color: 'var(--color-teal)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <BarChart3 style={{ width: '24px', height: '24px' }} />
                        <h3 style={{ fontSize: '18px', margin: 0 }}>{t.analyticsTitle}</h3>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--color-slate-400)', marginBottom: '20px', flexGrow: 1 }}>
                        {t.analyticsDesc}
                    </p>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        className="glass-button"
                        style={{ width: 'fit-content' }}
                    >
                        {t.openDashboard}
                    </button>
                </div>
            </section>

            {/* METRICS DASHBOARD PANEL */}
            <section className="glass-panel" style={{ padding: '28px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BellRing style={{ width: '18px', height: '18px', color: 'var(--color-sage)' }} />
                    Live Anti-Doping Monitor & Stats
                </h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '20px',
                }}>
                    {stats.map((stat, idx) => (
                        <div key={idx} className="glass-panel" style={{
                            padding: '16px 20px',
                            backgroundColor: 'rgba(255,255,255,0.01)',
                            border: '1px solid rgba(56, 189, 248, 0.04)',
                            borderRadius: '12px'
                        }}>
                            <span style={{ fontSize: '12px', color: 'var(--color-slate-400)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                {stat.label}
                            </span>
                            <div style={{
                                fontSize: '28px',
                                fontWeight: 800,
                                color: 'var(--text-heading)',
                                margin: '8px 0 4px',
                                fontFamily: 'var(--font-heading)'
                            }}>
                                {stat.value}
                            </div>
                            <span style={{
                                fontSize: '11px',
                                color: stat.value === 'Active' ? 'var(--color-sage)' : 'var(--color-sage-dark)',
                                fontWeight: 500
                            }}>
                                {stat.change}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
