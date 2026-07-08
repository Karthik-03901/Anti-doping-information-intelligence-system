import { useState } from 'react';
import { Search as SearchIcon, AlertTriangle, CheckCircle, Info, ChevronRight, HelpCircle } from 'lucide-react';
import { substances } from '../data/substances';
import type { Substance } from '../data/substances';

export default function SubstanceSearch() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSubstance, setSelectedSubstance] = useState<Substance | null>(null);
    const [filterStatus, setFilterStatus] = useState<string>('All');

    const filteredSubstances = substances.filter((sub) => {
        const matchesSearch = sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sub.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sub.wadaClass.toLowerCase().includes(searchQuery.toLowerCase());

        if (filterStatus === 'All') return matchesSearch;
        return matchesSearch && sub.status === filterStatus;
    });

    const getStatusBadge = (status: Substance['status']) => {
        switch (status) {
            case 'Prohibited At All Times':
                return <span className="glass-badge glass-badge-prohibited"><AlertTriangle style={{ width: '13px', height: '13px' }} /> Banned (All Times)</span>;
            case 'Prohibited In-Competition':
                return <span className="glass-badge glass-badge-prohibited" style={{ borderColor: 'rgba(244, 63, 94, 0.4)', color: '#fda4af' }}><AlertTriangle style={{ width: '13px', height: '13px' }} /> Banned (In-Comp)</span>;
            case 'Permitted':
                return <span className="glass-badge glass-badge-permitted"><CheckCircle style={{ width: '13px', height: '13px' }} /> Clean / Permitted</span>;
            case 'Specified / Conditional':
                return <span className="glass-badge glass-badge-conditional"><Info style={{ width: '13px', height: '13px' }} /> Conditional Limit</span>;
            default:
                return null;
        }
    };

    const getStatusAlertStyle = (status: Substance['status']) => {
        switch (status) {
            case 'Prohibited At All Times':
                return { borderLeft: '4px solid var(--color-rose)', backgroundColor: 'rgba(239, 68, 68, 0.05)' };
            case 'Prohibited In-Competition':
                return { borderLeft: '4px solid var(--color-amber)', backgroundColor: 'rgba(245, 158, 11, 0.05)' };
            case 'Permitted':
                return { borderLeft: '4px solid var(--color-sage-dark)', backgroundColor: 'rgba(34, 197, 94, 0.05)' };
            case 'Specified / Conditional':
                return { borderLeft: '4px solid var(--color-teal)', backgroundColor: 'rgba(45, 212, 191, 0.05)' };
            default:
                return {};
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">
            <section className="glass-panel" style={{ padding: '24px 32px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <SearchIcon style={{ color: 'var(--color-sage)' }} />
                    WADA Prohibited List Checker
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--color-slate-400)', marginBottom: '24px' }}>
                    Search for chemical compound names, common pharmaceutical brand names, or WADA class codes to verify if they are banned in sport. Always verify with official sports physician before administrating.
                </p>

                {/* Filters and Search Bar Container */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <div style={{ position: 'relative', flexGrow: 1, minWidth: '280px' }}>
                        <SearchIcon style={{
                            position: 'absolute',
                            left: '14px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--color-slate-400)',
                            width: '18px',
                            height: '18px'
                        }} />
                        <input
                            type="text"
                            placeholder="Search e.g. Clenbuterol, Ibuprofen, Ritalin, Ventolin..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="glass-input"
                            style={{ width: '100%', paddingLeft: '44px' }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                        {['All', 'Prohibited At All Times', 'Prohibited In-Competition', 'Permitted', 'Specified / Conditional'].map((option) => (
                            <button
                                key={option}
                                onClick={() => setFilterStatus(option)}
                                className={`glass-button ${filterStatus === option ? 'active' : ''}`}
                                style={{ fontSize: '13px', padding: '8px 12px' }}
                            >
                                {option === 'All' ? 'All Groups' : option}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Split Layout: Table and Detail Panel */}
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                {/* Left Side: Substance List Card */}
                <div className="glass-panel" style={{ flex: '2 1 500px', padding: '20px', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                        <h3 style={{ fontSize: '16px', color: 'var(--color-slate-100)' }}>Substance Matches ({filteredSubstances.length})</h3>
                        <span style={{ fontSize: '12px', color: 'var(--color-slate-400)' }}>Click row to analyze regulations</span>
                    </div>

                    {filteredSubstances.length === 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--color-slate-450)', gap: '12px' }}>
                            <HelpCircle style={{ width: '48px', height: '48px', opacity: 0.3 }} />
                            <p>No substances found matching "{searchQuery}"</p>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'left', color: 'var(--color-slate-400)' }}>
                                        <th style={{ padding: '12px 8px' }}>Compound Name</th>
                                        <th style={{ padding: '12px 8px' }}>Category</th>
                                        <th style={{ padding: '12px 8px' }}>Status</th>
                                        <th style={{ padding: '12px 8px' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredSubstances.map((sub) => (
                                        <tr
                                            key={sub.id}
                                            onClick={() => setSelectedSubstance(sub)}
                                            style={{
                                                borderBottom: '1px solid rgba(255,255,255,0.03)',
                                                cursor: 'pointer',
                                                backgroundColor: selectedSubstance?.id === sub.id ? 'rgba(134, 239, 172, 0.05)' : 'transparent',
                                                transition: 'background-color 0.2s',
                                            }}
                                            onMouseOver={(e) => {
                                                if (selectedSubstance?.id !== sub.id) {
                                                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
                                                }
                                            }}
                                            onMouseOut={(e) => {
                                                if (selectedSubstance?.id !== sub.id) {
                                                    e.currentTarget.style.backgroundColor = 'transparent';
                                                }
                                            }}
                                        >
                                            <td style={{ padding: '14px 8px', fontWeight: 650, color: 'var(--text-heading)' }}>{sub.name}</td>
                                            <td style={{ padding: '14px 8px', color: 'var(--color-slate-350)' }}>{sub.category}</td>
                                            <td style={{ padding: '14px 8px' }}>{getStatusBadge(sub.status)}</td>
                                            <td style={{ padding: '14px 8px', textAlign: 'right' }}>
                                                <ChevronRight style={{ width: '16px', height: '16px', color: 'var(--color-slate-400)', opacity: 0.7 }} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Right Side: Detailed analysis panel */}
                <div className="glass-panel" style={{ flex: '1 1 320px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h3 style={{ fontSize: '18px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px', color: 'var(--text-heading)' }}>
                        Regulation Analysis
                    </h3>

                    {selectedSubstance ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-fade-in">
                            <div>
                                <h4 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-heading)', marginBottom: '4px' }}>
                                    {selectedSubstance.name}
                                </h4>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                                    {getStatusBadge(selectedSubstance.status)}
                                    <span className="glass-badge glass-badge-info" style={{ textTransform: 'none' }}>
                                        {selectedSubstance.wadaClass}
                                    </span>
                                </div>
                            </div>

                            {/* Status explanation alert box */}
                            <div style={{
                                borderRadius: '8px',
                                padding: '16px',
                                fontSize: '13.5px',
                                lineHeight: '1.5',
                                ...getStatusAlertStyle(selectedSubstance.status)
                            }}>
                                <span style={{ fontWeight: 700, display: 'block', marginBottom: '4px', textTransform: 'uppercase', fontSize: '11px', color: 'var(--text-heading)' }}>
                                    Regulatory Description
                                </span>
                                {selectedSubstance.description}
                            </div>

                            {/* TUE Section */}
                            <div>
                                <h5 style={{ fontSize: '13px', textTransform: 'uppercase', color: 'var(--color-sage)', letterSpacing: '0.5px', marginBottom: '6px', fontWeight: 700 }}>
                                    Therapeutic Use Exemption (TUE)
                                </h5>
                                <p style={{ fontSize: '13px', color: 'var(--color-slate-350)', lineHeight: '1.4' }}>
                                    {selectedSubstance.tueRequirement}
                                </p>
                            </div>

                            {/* Alternatives Section (if prohibited) */}
                            {selectedSubstance.alternatives?.length > 0 && (
                                <div>
                                    <h5 style={{ fontSize: '13px', textTransform: 'uppercase', color: 'var(--color-teal)', letterSpacing: '0.5px', marginBottom: '6px', fontWeight: 700 }}>
                                        Permitted Alternatives
                                    </h5>
                                    <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '13px', color: 'var(--color-slate-350)' }}>
                                        {selectedSubstance.alternatives.map((alt, idx) => (
                                            <li key={idx} style={{ marginBottom: '4px' }}>{alt}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--color-slate-400)', gap: '12px', padding: '40px 0', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '12px' }}>
                            <SearchIcon style={{ width: '32px', height: '32px', opacity: 0.3 }} />
                            <p style={{ fontSize: '13.5px', textAlign: 'center', maxWidth: '200px' }}>
                                Select a medication from the list to view compliance analysis, WADA constraints, and cleaner medical alternatives.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
