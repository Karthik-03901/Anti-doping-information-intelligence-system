import { useState } from 'react';
import { BarChart3, Map, ShieldAlert, Sparkles, AlertTriangle, Eye, Shield, CheckCircle, Clock } from 'lucide-react';

interface IntelReport {
    id: string;
    sport: string;
    substanceClass: string;
    date: string;
    status: 'Pending' | 'Under Investigation' | 'Closed - Confirmed' | 'Dismissed';
    urgency: 'Low' | 'Medium' | 'High' | 'Critical';
    summary: string;
}

const initialReports: IntelReport[] = [
    {
        id: 'REP-742',
        sport: 'Weightlifting',
        substanceClass: 'S1. Anabolic Agents (Steroids)',
        date: '2026-07-05',
        status: 'Under Investigation',
        urgency: 'Critical',
        summary: 'Anonymous disclosure alleging systematic steroid distribution by head coach during training camps.'
    },
    {
        id: 'REP-619',
        sport: 'Cycling',
        substanceClass: 'S2. Peptide Hormones (EPO)',
        date: '2026-07-04',
        status: 'Pending',
        urgency: 'High',
        summary: 'Micro-dose administration calendar and syringe packages photographed in athlete motel bins.'
    },
    {
        id: 'REP-508',
        sport: 'Athletics',
        substanceClass: 'S6. Stimulants',
        date: '2026-07-01',
        status: 'Closed - Confirmed',
        urgency: 'Medium',
        summary: 'Coach caught with prescription Ritalin vials during flight customs check. Verified positive urine tests.'
    },
    {
        id: 'REP-492',
        sport: 'Swimming',
        substanceClass: 'S9. Glucocorticoids',
        date: '2026-06-28',
        status: 'Dismissed',
        urgency: 'Low',
        summary: 'Allegations of unauthorized anti-inflammatory sprays. Investigated and determined covered by active TUE.'
    },
    {
        id: 'REP-381',
        sport: 'Biathlon',
        substanceClass: 'S4. Hormone Modulators',
        date: '2026-06-25',
        status: 'Closed - Confirmed',
        urgency: 'High',
        summary: 'Intravenous infusion setup witnessed in team cabin during international tournament. Disciplinary action ready.'
    }
];

export default function IntelDashboard() {
    const [reports, setReports] = useState<IntelReport[]>(initialReports);
    const [activeReport, setActiveReport] = useState<IntelReport | null>(reports[0]);
    const [statusFilter, setStatusFilter] = useState<'All' | IntelReport['status']>('All');

    const filteredReports = reports.filter(r => statusFilter === 'All' ? true : r.status === statusFilter);

    const handleUpdateStatus = (id: string, newStatus: IntelReport['status']) => {
        const updated = reports.map(r => {
            if (r.id === id) {
                const u = { ...r, status: newStatus };
                if (activeReport?.id === id) {
                    setActiveReport(u);
                }
                return u;
            }
            return r;
        });
        setReports(updated);
    };

    const getUrgencyColor = (urgency: IntelReport['urgency']) => {
        switch (urgency) {
            case 'Critical': return 'var(--color-rose)';
            case 'High': return 'var(--color-amber)';
            case 'Medium': return 'var(--color-teal)';
            case 'Low': return 'var(--color-slate-400)';
            default: return '#fff';
        }
    };

    const getStatusIcon = (status: IntelReport['status']) => {
        switch (status) {
            case 'Pending':
                return <Clock style={{ width: '13px', height: '13px', color: 'var(--color-amber)' }} />;
            case 'Under Investigation':
                return <AlertTriangle style={{ width: '13px', height: '13px', color: 'var(--color-teal)' }} />;
            case 'Closed - Confirmed':
                return <CheckCircle style={{ width: '13px', height: '13px', color: 'var(--color-sage)' }} />;
            case 'Dismissed':
                return <Shield style={{ width: '13px', height: '13px', color: 'var(--color-slate-400)' }} />;
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">

            {/* Overview stats */}
            <section className="glass-panel" style={{ padding: '24px 32px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BarChart3 style={{ color: 'var(--color-teal)' }} />
                    Compliance Intelligence Dashboard
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--color-slate-400)' }}>
                    Review secure whistleblower feeds, analyze geographical hotspot metrics, and manage active inquiry queues.
                </p>
            </section>

            {/* Analytics Charts & Maps */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
                gap: '24px',
            }}>
                {/* SVG Chart Panel */}
                <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-heading)' }}>
                        <Sparkles style={{ width: '16px', height: '16px', color: 'var(--color-sage)' }} />
                        Violations By Drug Category (YTD)
                    </h3>

                    {/* SVG Bar Chart */}
                    <div style={{ marginTop: '10px' }}>
                        <svg viewBox="0 0 400 240" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
                            <g style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fill: 'var(--color-slate-400)' }}>
                                {/* Horizontal reference lines */}
                                <line x1="60" y1="30" x2="380" y2="30" stroke="rgba(255,255,255,0.05)" />
                                <line x1="60" y1="80" x2="380" y2="80" stroke="rgba(255,255,255,0.05)" />
                                <line x1="60" y1="130" x2="380" y2="130" stroke="rgba(255,255,255,0.05)" />
                                <line x1="60" y1="180" x2="380" y2="180" stroke="rgba(255,255,255,0.05)" />

                                {/* Y-axis Labels */}
                                <text x="50" y="34" textAnchor="end">80 cases</text>
                                <text x="50" y="84" textAnchor="end">50 cases</text>
                                <text x="50" y="134" textAnchor="end">20 cases</text>
                                <text x="50" y="184" textAnchor="end">0 cases</text>

                                {/* Bars */}
                                {/* S1. Anabolic */}
                                <rect x="80" y="45" width="28" height="135" rx="3" fill="url(#chart-grad-sage)" style={{ transition: 'all 0.5s' }} />
                                <text x="94" y="200" textAnchor="middle" fill="var(--text-body)" fontWeight="600">S1 Anabolics</text>
                                <text x="94" y="38" textAnchor="middle" fill="var(--color-sage)" fontWeight="bold">72</text>

                                {/* S2. Peptides */}
                                <rect x="160" y="90" width="28" height="90" rx="3" fill="url(#chart-grad-teal)" />
                                <text x="174" y="200" textAnchor="middle" fill="var(--text-body)" fontWeight="600">S2 Peptides</text>
                                <text x="174" y="83" textAnchor="middle" fill="var(--color-teal)" fontWeight="bold">48</text>

                                {/* S6. Stimulants */}
                                <rect x="240" y="70" width="28" height="110" rx="3" fill="url(#chart-grad-sage)" />
                                <text x="254" y="200" textAnchor="middle" fill="var(--text-body)" fontWeight="600">S6 Stimulants</text>
                                <text x="254" y="63" textAnchor="middle" fill="var(--color-sage)" fontWeight="bold">59</text>

                                {/* Others */}
                                <rect x="320" y="137" width="28" height="43" rx="3" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.2)" />
                                <text x="334" y="200" textAnchor="middle" fill="var(--text-body)" fontWeight="600">S9 Glucocort</text>
                                <text x="334" y="130" textAnchor="middle" fill="var(--color-slate-300)" fontWeight="bold">18</text>
                            </g>

                            {/* Gradients */}
                            <defs>
                                <linearGradient id="chart-grad-sage" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="var(--color-sage)" stopOpacity="0.8" />
                                    <stop offset="100%" stopColor="rgba(34, 197, 94, 0.15)" stopOpacity="0.0" />
                                </linearGradient>
                                <linearGradient id="chart-grad-teal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="var(--color-teal)" stopOpacity="0.8" />
                                    <stop offset="100%" stopColor="rgba(13, 148, 136, 0.15)" stopOpacity="0.0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                {/* Hotspot Map Card */}
                <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-heading)' }}>
                        <Map style={{ width: '16px', height: '16px', color: 'var(--color-teal)' }} />
                        Geographical Intelligence Hotspots
                    </h3>

                    <div style={{
                        flexGrow: 1,
                        minHeight: '170px',
                        position: 'relative',
                        background: 'rgba(6, 12, 9, 0.4)',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}>
                        {/* Mock abstract geometric mapping grid decoration */}
                        <div style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
                            backgroundSize: '12px 12px',
                            opacity: 0.8
                        }} />

                        {/* Simulated Radar scanner sweep */}
                        <div style={{
                            position: 'absolute',
                            width: '150px',
                            height: '150px',
                            borderRadius: '50%',
                            border: '1px solid rgba(45, 212, 191, 0.1)',
                            background: 'radial-gradient(circle, rgba(45, 212, 191, 0.02) 0%, transparent 70%)',
                            top: '15px'
                        }} />

                        {/* Geographical marker points */}
                        {/* Europe */}
                        <div style={{ position: 'absolute', top: '35%', left: '42%' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-rose)', boxShadow: '0 0 10px var(--color-rose)' }} className="pulse-ping" />
                            <span style={{ fontSize: '9px', color: 'var(--text-body)', position: 'absolute', top: '-14px', left: '-15px', whiteSpace: 'nowrap', fontWeight: 600 }}>EU Region (4)</span>
                        </div>

                        {/* North America */}
                        <div style={{ position: 'absolute', top: '30%', left: '18%' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-amber)', boxShadow: '0 0 10px var(--color-amber)' }} />
                            <span style={{ fontSize: '9px', color: 'var(--text-body)', position: 'absolute', top: '-14px', left: '-15px', whiteSpace: 'nowrap', fontWeight: 600 }}>NA Region (2)</span>
                        </div>

                        {/* East Asia */}
                        <div style={{ position: 'absolute', top: '48%', left: '72%' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-rose)', boxShadow: '0 0 10px var(--color-rose)' }} />
                            <span style={{ fontSize: '9px', color: 'var(--text-body)', position: 'absolute', top: '-14px', left: '-15px', whiteSpace: 'nowrap', fontWeight: 600 }}>AS Region (5)</span>
                        </div>

                        <span style={{ fontSize: '11px', color: 'var(--color-slate-400)', zIndex: 10, position: 'absolute', bottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <ShieldAlert style={{ width: '12px', height: '12px', color: 'var(--color-rose)' }} />  Active Global Telemetry Streaming
                        </span>
                    </div>
                </div>
            </div>

            {/* SECURE INCIDENT LOG QUEUE */}
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                {/* Left column: List of filings */}
                <div className="glass-panel" style={{ flex: '2 1 480px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                        <h3 style={{ fontSize: '16px', color: 'var(--text-heading)' }}>Incoming Intelligence Logs</h3>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {['All', 'Pending', 'Under Investigation', 'Closed - Confirmed', 'Dismissed'].map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setStatusFilter(filter as any)}
                                    className={`glass-button ${statusFilter === filter ? 'active' : ''}`}
                                    style={{ fontSize: '11.5px', padding: '4px 10px', borderRadius: '15px' }}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'left', color: 'var(--color-slate-400)' }}>
                                    <th style={{ padding: '8px 4px' }}>Case ID</th>
                                    <th style={{ padding: '8px 4px' }}>Sport</th>
                                    <th style={{ padding: '8px 4px' }}>Urgency</th>
                                    <th style={{ padding: '8px 4px' }}>Stage</th>
                                    <th style={{ padding: '8px 4px' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReports.map((report) => (
                                    <tr
                                        key={report.id}
                                        onClick={() => setActiveReport(report)}
                                        style={{
                                            borderBottom: '1px solid rgba(255,255,255,0.03)',
                                            cursor: 'pointer',
                                            backgroundColor: activeReport?.id === report.id ? 'rgba(45, 212, 191, 0.05)' : 'transparent',
                                            transition: 'background-color 0.2s',
                                        }}
                                    >
                                        <td style={{ padding: '12px 4px', fontWeight: 700, color: 'var(--color-teal)' }}>{report.id}</td>
                                        <td style={{ padding: '12px 4px', color: 'var(--text-heading)', fontWeight: 500 }}>{report.sport}</td>
                                        <td style={{ padding: '12px 4px' }}>
                                            <span style={{ color: getUrgencyColor(report.urgency), fontWeight: 600 }}>{report.urgency}</span>
                                        </td>
                                        <td style={{ padding: '12px 4px' }}>
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--color-slate-350)' }}>
                                                {getStatusIcon(report.status)}
                                                {report.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '12px 4px', textAlign: 'right' }}>
                                            <Eye style={{ width: '14px', height: '14px', color: 'var(--color-slate-400)', opacity: 0.6 }} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right column: Action Board */}
                <div className="glass-panel" style={{ flex: '1 1 320px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h3 style={{ fontSize: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px', color: 'var(--text-heading)' }}>
                        Investigation Action Board
                    </h3>

                    {activeReport ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }} className="animate-fade-in">
                            <div>
                                <span style={{ fontSize: '11px', color: 'var(--color-slate-400)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    CASE ID: {activeReport.id} | Logged: {activeReport.date}
                                </span>
                                <h4 style={{ fontSize: '18px', color: 'var(--text-heading)', margin: '4px 0' }}>
                                    {activeReport.sport} Investigation
                                </h4>
                                <p style={{ fontSize: '13px', color: 'var(--color-slate-400)', fontStyle: 'italic' }}>
                                    Compound involved: {activeReport.substanceClass}
                                </p>
                            </div>

                            {/* Urgency and Status values */}
                            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                                <div>
                                    <span style={{ fontSize: '11px', display: 'block', color: 'var(--color-slate-420)' }}>Urgency</span>
                                    <span style={{ color: getUrgencyColor(activeReport.urgency), fontWeight: 700, fontSize: '13px' }}>
                                        {activeReport.urgency}
                                    </span>
                                </div>
                                <div>
                                    <span style={{ fontSize: '11px', display: 'block', color: 'var(--color-slate-420)' }}>Current status</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 650 }}>
                                        {getStatusIcon(activeReport.status)}
                                        {activeReport.status}
                                    </span>
                                </div>
                            </div>

                            {/* Intelligence Summary text snippet */}
                            <div style={{
                                borderRadius: '8px',
                                padding: '12px',
                                fontSize: '13px',
                                backgroundColor: 'rgba(0,0,0,0.15)',
                                border: '1px solid rgba(255,255,255,0.04)',
                                lineHeight: '1.45',
                                color: 'var(--color-slate-300)'
                            }}>
                                {activeReport.summary}
                            </div>

                            {/* Status Update Actions */}
                            <div style={{
                                marginTop: '10px',
                                borderTop: '1px solid rgba(255,255,255,0.05)',
                                paddingTop: '16px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                            }}>
                                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-sage)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Dispatch Status Actions
                                </span>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                    <button
                                        onClick={() => handleUpdateStatus(activeReport.id, 'Under Investigation')}
                                        className="glass-button"
                                        style={{ fontSize: '11px', padding: '6px', justifyContent: 'center' }}
                                        disabled={activeReport.status === 'Under Investigation'}
                                    >
                                        Investigate
                                    </button>
                                    <button
                                        onClick={() => handleUpdateStatus(activeReport.id, 'Closed - Confirmed')}
                                        className="glass-button"
                                        style={{ fontSize: '11px', padding: '6px', justifyContent: 'center' }}
                                        disabled={activeReport.status === 'Closed - Confirmed'}
                                    >
                                        Confirm Banning
                                    </button>
                                    <button
                                        onClick={() => handleUpdateStatus(activeReport.id, 'Dismissed')}
                                        className="glass-button"
                                        style={{ fontSize: '11px', padding: '6px', justifyContent: 'center' }}
                                        disabled={activeReport.status === 'Dismissed'}
                                    >
                                        Dismiss Case
                                    </button>
                                    <button
                                        onClick={() => handleUpdateStatus(activeReport.id, 'Pending')}
                                        className="glass-button"
                                        style={{ fontSize: '11px', padding: '6px', justifyContent: 'center' }}
                                        disabled={activeReport.status === 'Pending'}
                                    >
                                        Set Pending
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p style={{ fontSize: '13px', color: 'var(--color-slate-400)', textAlign: 'center', padding: '20px 0' }}>
                            Select a report from the table to access intelligence summary and execute compliance status actions.
                        </p>
                    )}
                </div>
            </div>

            <style>{`
        @keyframes pulsePing {
          0% { box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(248, 113, 113, 0); }
          100% { box-shadow: 0 0 0 0 rgba(248, 113, 113, 0); }
        }
        .pulse-ping {
          animation: pulsePing 2s infinite;
        }
      `}</style>
        </div>
    );
}
