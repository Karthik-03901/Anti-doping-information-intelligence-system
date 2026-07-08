import { useState, useEffect } from 'react';
import { MessageSquare, Clock, User, ShieldAlert, Check, HelpCircle } from 'lucide-react';
import { translations } from '../data/translations';
import type { Locale } from '../data/translations';
import { supabase } from '../utils/supabaseClient';

interface ConsultationTicket {
    id: string;
    category: string;
    message: string;
    date: string;
    status: 'Pending' | 'SLA Dispatched' | 'Resolved';
    officerResponse?: string;
    slaHours: number;
}

const initialTickets: ConsultationTicket[] = [
    {
        id: 'QURY-379',
        category: 'Prescription Drug Check',
        message: 'I have been prescribed Ventolin (Salbutamol) for seasonal allergy and mild asthma symptoms. Is there a maximum dosage allowed in-competition, and does it require TUE filing?',
        date: '2026-07-05',
        status: 'Resolved',
        officerResponse: 'Yes. Salbutamol is specified under Section S3 (Beta-2 Agonists). It is permitted by inhalation up to a maximum of 1,600 micrograms over 24 hours in divided doses, not to exceed 800 micrograms over 12 hours. Any concentration exceeding these limits requires a Therapeutic Use Exemption (TUE) supported by full clinical assessment.',
        slaHours: 0
    },
    {
        id: 'QURY-104',
        category: 'Dietary Supplement Inquiry',
        message: 'Can I consume protein isolates containing Maca root extracts? Do they represent risk of contamination with steroid receptor modulators?',
        date: '2026-07-06',
        status: 'SLA Dispatched',
        slaHours: 25
    }
];

interface AskExpertProps {
    language: Locale;
}

export default function AskExpert({ language }: AskExpertProps) {
    const t = translations[language];

    const [tickets, setTickets] = useState<ConsultationTicket[]>(initialTickets);
    const [activeTicket, setActiveTicket] = useState<ConsultationTicket | null>(null);

    // Form input state
    const [category, setCategory] = useState('Prescription Drug Check');
    const [message, setMessage] = useState('');

    // Sync activeTicket when tickets change
    useEffect(() => {
        if (!activeTicket && tickets.length > 0) {
            setActiveTicket(tickets[0]);
        }
    }, [tickets, activeTicket]);

    // Fetch from Supabase on mount
    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const { data, error } = await supabase
                    .from('consultations')
                    .select('*')
                    .order('created_at', { ascending: false });
                if (error) throw error;
                if (data && data.length > 0) {
                    const formattedTickets: ConsultationTicket[] = data.map(t => ({
                        id: t.id,
                        category: t.category,
                        message: t.message,
                        date: t.created_at.substring(0, 10),
                        status: t.status === 'Open' ? 'Pending' : t.status === 'In Progress' ? 'SLA Dispatched' : 'Resolved',
                        officerResponse: t.status === 'Resolved' ? 'System received inquiry. A compliance officer has processed your request successfully.' : undefined,
                        slaHours: t.status === 'Open' ? 4 : t.status === 'In Progress' ? 24 : 0
                    }));
                    setTickets(prev => {
                        const combined = [...formattedTickets, ...prev];
                        const unique = combined.filter((v, i, a) => a.findIndex(tick => tick.id === v.id) === i);
                        return unique;
                    });
                }
            } catch (err) {
                console.error('Error fetching consultations:', err);
            }
        };
        fetchTickets();
    }, []);

    const triggerAutoResponse = (ticket: ConsultationTicket) => {
        setTimeout(async () => {
            let responseText = "Inquiry received. Regarding your prescription, please verify the exact compound name using our Substance Checker. If the compound belongs to any prohibited S1-S9 classes, it is banned under strict liability rules. Consult your sports physician to seek clean alternatives or submit a TUE application.";

            const textLower = ticket.message.toLowerCase();
            if (textLower.includes('creatine') || textLower.includes('supplement')) {
                responseText = "Creatine monohydrate is NOT a prohibited substance. However, raw dietary supplements pose an inherent risk of contamination with trace anabolic elements or stimulants. Look for 'Certified for Sport' or 'Informed Choice' testing certifications on the packaging before consuming.";
            } else if (textLower.includes('ritalin') || textLower.includes('adderall') || textLower.includes('adhd')) {
                responseText = "Stimulants like Methylphenidate (Ritalin) and Amphetamine (Adderall) are prohibited in-competition under Section S6 (Stimulants). If you require ADHD therapy, you MUST submit a Therapeutic Use Exemption (TUE) along with medical history logs before competing.";
            } else if (textLower.includes('banned') || textLower.includes('prohibited')) {
                responseText = "Under the Principle of Strict Liability, athletes are responsible for any substance found in their body specimen. Always check medications before ingestion and leverage therapeutic use protocols where needed.";
            }

            const isUuid = ticket.id.length > 8;
            if (isUuid) {
                try {
                    await supabase
                        .from('consultations')
                        .update({ status: 'Resolved' })
                        .eq('id', ticket.id);
                } catch (err) {
                    console.error('Failed to update status in Supabase:', err);
                }
            }

            setTickets(prev => prev.map(t => {
                if (t.id === ticket.id) {
                    return {
                        ...t,
                        status: 'Resolved',
                        officerResponse: responseText,
                        slaHours: 0
                    };
                }
                return t;
            }));
        }, 1500);
    };

    const handleSubmitInquiry = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        const tryInsertDb = async () => {
            try {
                let mappedCategory = 'Other';
                if (category === 'Prescription Drug Check' || category === 'Dietary Supplement Inquiry') {
                    mappedCategory = 'Medication Inquiry';
                } else if (category === 'TUE Process Guidance') {
                    mappedCategory = 'TUE Rules';
                }

                const { data, error } = await supabase
                    .from('consultations')
                    .insert([{
                        subject: `Inquiry: ${category}`,
                        category: mappedCategory,
                        message,
                        status: 'Open'
                    }])
                    .select();

                if (error) throw error;
                if (data && data[0]) {
                    const insertedTicket: ConsultationTicket = {
                        id: data[0].id,
                        category: category,
                        message: data[0].message,
                        date: data[0].created_at.substring(0, 10),
                        status: 'Pending',
                        slaHours: 4
                    };
                    setTickets(prev => [insertedTicket, ...prev]);
                    setActiveTicket(insertedTicket);
                    triggerAutoResponse(insertedTicket);
                }
            } catch (err) {
                console.error('Failed to insert consultation ticket into Supabase, falling back to local memory:', err);
                const localTicket: ConsultationTicket = {
                    id: 'QURY-' + Math.floor(100 + Math.random() * 900),
                    category,
                    message,
                    date: new Date().toISOString().substring(0, 10),
                    status: 'Pending',
                    slaHours: 4
                };
                setTickets(prev => [localTicket, ...prev]);
                setActiveTicket(localTicket);
                triggerAutoResponse(localTicket);
            }
        };

        tryInsertDb();
        setMessage('');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">
            <section className="glass-panel" style={{ padding: '24px 32px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MessageSquare style={{ color: 'var(--color-sage)' }} />
                    {t.consultTitle}
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--color-slate-400)' }}>
                    {t.consultDesc}
                </p>
            </section>

            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>

                {/* Left side: Inquiry Form */}
                <div className="glass-panel" style={{ flex: '1 1 360px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h3 style={{ fontSize: '16px', color: 'var(--text-heading)', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
                        Submit Consultation Ticket
                    </h3>

                    <form onSubmit={handleSubmitInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                            <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Query Category</label>
                            <select
                                className="glass-input"
                                style={{ width: '100%', background: 'rgba(6, 12, 9, 0.95)', cursor: 'pointer' }}
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="Prescription Drug Check">Medication / Prescription Clarification</option>
                                <option value="Dietary Supplement Inquiry">Nutritional Supplement Analysis</option>
                                <option value="TUE Process Guidance">TUE Submission Guidance</option>
                                <option value="WADA Regulations">General WADA / Anti-Doping Regulations</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Message Details</label>
                            <textarea
                                className="glass-input"
                                placeholder="Type your medical query or brand name checks here... (e.g. Try asking about 'creatine contamination' or 'Ritalin ADHD clearance' to test automated responses)"
                                style={{ width: '100%', height: '140px', resize: 'vertical' }}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="glass-button active" style={{ padding: '10px', justifyContent: 'center' }}>
                            Dispatch Inquiry Ticket
                        </button>
                    </form>
                </div>

                {/* Middle side: Active Tickets lists */}
                <div className="glass-panel" style={{ flex: '1 1 300px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 style={{ fontSize: '16px', color: 'var(--text-heading)', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
                        Your Open Consultations
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '380px' }}>
                        {tickets.map((t) => (
                            <div
                                key={t.id}
                                onClick={() => setActiveTicket(t)}
                                style={{
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    borderRadius: '8px',
                                    padding: '12px',
                                    cursor: 'pointer',
                                    backgroundColor: activeTicket?.id === t.id ? 'rgba(45, 212, 191, 0.05)' : 'transparent',
                                    transition: 'background-color 0.2s',
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-teal)' }}>{t.id}</span>
                                    <span style={{
                                        fontSize: '10px',
                                        padding: '2px 6px',
                                        borderRadius: '8px',
                                        backgroundColor: t.status === 'Resolved' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                                        color: t.status === 'Resolved' ? 'var(--color-sage)' : 'var(--color-amber)',
                                        border: t.status === 'Resolved' ? '1px solid rgba(34, 197, 94, 0.3)' : '1px solid rgba(245, 158, 11, 0.3)'
                                    }}>
                                        {t.status}
                                    </span>
                                </div>
                                <h4 style={{ fontSize: '13.5px', color: 'var(--text-heading)', margin: 0 }}>{t.category}</h4>
                                <p style={{ fontSize: '11px', color: 'var(--color-slate-400)', margin: '4px 0 0 0', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                                    {t.message}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right side: Chat Details Panel */}
                <div className="glass-panel" style={{ flex: '2 1 350px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '380px' }}>
                    <h3 style={{ fontSize: '16px', color: 'var(--text-heading)', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
                        Consultation Log Details
                    </h3>

                    {activeTicket ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flexGrow: 1 }} className="animate-fade-in">
                            <div style={{ borderBottom: '1px dashed rgba(255,255,255,0.06)', paddingBottom: '10px' }}>
                                <span style={{ fontSize: '11px', color: 'var(--color-slate-400)' }}>LOG ID: {activeTicket.id} | Date: {activeTicket.date}</span>
                                <h4 style={{ fontSize: '16px', color: 'var(--text-heading)', margin: '4px 0 0 0' }}>{activeTicket.category}</h4>
                            </div>

                            {/* Athlete Question Box */}
                            <div style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: 'var(--color-teal)', marginBottom: '4px' }}>
                                    <User style={{ width: '12px', height: '12px' }} /> Athlete Message
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', padding: '12px', borderRadius: '8px', fontSize: '13px', color: 'var(--color-slate-200)', lineHeight: '1.45' }}>
                                    {activeTicket.message}
                                </div>
                            </div>

                            {/* Response status SLA */}
                            {activeTicket.status === 'SLA Dispatched' && (
                                <div style={{
                                    display: 'flex',
                                    gap: '8px',
                                    background: 'rgba(245, 158, 11, 0.05)',
                                    borderLeft: '3px solid var(--color-amber)',
                                    padding: '12px',
                                    borderRadius: '4px',
                                    width: 'fit-content',
                                    marginTop: '10px'
                                }}>
                                    <Clock style={{ width: '16px', height: '16px', color: 'var(--color-amber)', flexShrink: 0, marginTop: '2px' }} />
                                    <div>
                                        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-heading)', display: 'block' }}>Response SLA Underway</span>
                                        <p style={{ fontSize: '11.5px', color: 'var(--color-slate-400)', margin: '2px 0 0 0' }}>Education physician has been paged. Guaranteed response within {activeTicket.slaHours} hours.</p>
                                    </div>
                                </div>
                            )}

                            {/* Education Officer Response Box */}
                            {activeTicket.status === 'Resolved' && activeTicket.officerResponse ? (
                                <div style={{ alignSelf: 'flex-end', maxWidth: '85%', marginTop: '10px' }} className="animate-fade-in">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: 'var(--color-sage)', marginBottom: '4px', justifyContent: 'flex-end' }}>
                                        Shield Compliance Officer <Check style={{ width: '12.5px', height: '12.5px' }} />
                                    </div>
                                    <div style={{ background: 'rgba(34, 197, 94, 0.04)', border: '1px solid rgba(134, 239, 172, 0.1)', padding: '12px', borderRadius: '8px', fontSize: '13px', color: 'var(--color-slate-200)', lineHeight: '1.45' }}>
                                        {activeTicket.officerResponse}
                                    </div>
                                </div>
                            ) : activeTicket.status === 'Pending' ? (
                                <div style={{ alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate-400)', marginTop: '20px' }}>
                                    <ShieldAlert style={{ width: '16px', height: '16px', animation: 'spin 1.5s infinite linear' }} className="pulse-ping" />
                                    <span style={{ fontSize: '12.5px', fontStyle: 'italic' }}>Officer analyzing query context...</span>
                                </div>
                            ) : null}

                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--color-slate-400)', padding: '40px 0', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '12px', gap: '10px' }}>
                            <HelpCircle style={{ width: '28px', height: '28px', opacity: 0.3 }} />
                            <p style={{ fontSize: '13px', textAlign: 'center' }}>
                                Select an open consultation ticket to display response timeline logs.
                            </p>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}
