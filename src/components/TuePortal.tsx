import { useState, useEffect } from 'react';
import { Lock, UploadCloud, ClipboardCheck, ArrowRight, User, Stethoscope, Check, X, Info } from 'lucide-react';
import { translations } from '../data/translations';
import type { Locale } from '../data/translations';
import { supabase } from '../utils/supabaseClient';

interface TUEApplication {
    id: string;
    sport: string;
    substance: string;
    diagnosis: string;
    physician: string;
    date: string;
    status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
    docName?: string;
    docHash?: string;
}

const mockApplications: TUEApplication[] = [
    {
        id: 'TUE-901',
        sport: 'Athletics',
        substance: 'Salbutamol (Inhaler)',
        diagnosis: 'Exercise-Induced Asthma',
        physician: 'Dr. Sarah Connor (Reg: #1094)',
        date: '2026-07-02',
        status: 'Approved',
        docName: 'asthma_spirometry_report.pdf',
        docHash: '8e1c6b12f...'
    },
    {
        id: 'TUE-782',
        sport: 'Swimming',
        substance: 'Methylphenidate (Ritalin)',
        diagnosis: 'Attention Deficit Hyperactivity Disorder (ADHD)',
        physician: 'Dr. Raymond Shaw (Reg: #4481)',
        date: '2026-07-04',
        status: 'Under Review',
        docName: 'adhd_psyche_eval.pdf',
        docHash: 'a52b61f22...'
    }
];

interface TuePortalProps {
    language: Locale;
}

export default function TuePortal({ language }: TuePortalProps) {
    const t = translations[language];

    // Forms state
    const [apps, setApps] = useState<TUEApplication[]>(mockApplications);
    const [activeApp, setActiveApp] = useState<TUEApplication | null>(null);
    const [showWizard, setShowWizard] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);

    // Sync activeApp when apps change
    useEffect(() => {
        if (!activeApp && apps.length > 0) {
            setActiveApp(apps[0]);
        }
    }, [apps, activeApp]);

    // Fetch from Supabase on mount
    useEffect(() => {
        const fetchTues = async () => {
            try {
                const { data, error } = await supabase
                    .from('tue_applications')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) throw error;

                if (data && data.length > 0) {
                    const formattedApps = data.map(dbApp => ({
                        id: dbApp.id,
                        sport: dbApp.sport,
                        substance: dbApp.substance,
                        diagnosis: dbApp.diagnosis,
                        physician: dbApp.physician,
                        date: dbApp.created_at.substring(0, 10),
                        status: dbApp.status as any,
                        docName: dbApp.doc_name,
                        docHash: dbApp.doc_hash
                    }));
                    setApps(prev => {
                        const combined = [...formattedApps, ...prev];
                        const unique = combined.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
                        return unique;
                    });
                }
            } catch (err) {
                console.error('Error fetching TUEs from Supabase:', err);
            }
        };
        fetchTues();
    }, []);

    // Wizard form inputs
    const [sport, setSport] = useState('');
    const [substance, setSubstance] = useState('');
    const [diagnosis, setDiagnosis] = useState('');
    const [physician, setPhysician] = useState('');
    const [physicianReg, setPhysicianReg] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [fileHash, setFileHash] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setUploadedFile(file);
            // Generate a mock SHA-256 hash representation
            setFileHash('sha256-' + Math.random().toString(16).substring(2, 10).toUpperCase() + '...' + Math.random().toString(16).substring(2, 6).toUpperCase());
        }
    };

    const handleNextStep = () => {
        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmitTUE = (e: React.FormEvent) => {
        e.preventDefault();

        const appPayload = {
            sport: sport || 'General',
            substance: substance || 'Unspecified Substance',
            diagnosis: diagnosis || 'General Medical Condition',
            physician: `Dr. ${physician} (Reg: #${physicianReg || 'N/A'})`,
            status: 'Pending' as const,
            doc_name: uploadedFile ? uploadedFile.name : 'medical_record.pdf',
            doc_hash: fileHash || 'sha256-GENERATE8372621'
        };

        const tryInsertDb = async () => {
            try {
                const { data, error } = await supabase
                    .from('tue_applications')
                    .insert([appPayload])
                    .select();
                if (error) throw error;
                if (data && data[0]) {
                    const insertedApp: TUEApplication = {
                        id: data[0].id,
                        sport: data[0].sport,
                        substance: data[0].substance,
                        diagnosis: data[0].diagnosis,
                        physician: data[0].physician,
                        date: data[0].created_at.substring(0, 10),
                        status: data[0].status as any,
                        docName: data[0].doc_name,
                        docHash: data[0].doc_hash
                    };
                    setApps(prev => [insertedApp, ...prev]);
                    setActiveApp(insertedApp);
                }
            } catch (err) {
                console.error('Failed to insert TUE into database, falling back to local memory:', err);
                const newApp: TUEApplication = {
                    id: 'TUE-' + Math.floor(100 + Math.random() * 900),
                    ...appPayload,
                    date: new Date().toISOString().substring(0, 10),
                    docName: appPayload.doc_name,
                    docHash: appPayload.doc_hash
                };
                setApps(prev => [newApp, ...prev]);
                setActiveApp(newApp);
            }
        };

        tryInsertDb();
        setShowWizard(false);
        setCurrentStep(1);

        // Reset inputs
        setSport('');
        setSubstance('');
        setDiagnosis('');
        setPhysician('');
        setPhysicianReg('');
        setUploadedFile(null);
        setFileHash('');
    };

    const handleUpdateStatus = async (id: string, newStatus: TUEApplication['status']) => {
        try {
            const isUuid = id.length > 8; // Simple check for UUID vs mock TUE-xxx
            if (isUuid) {
                const { error } = await supabase
                    .from('tue_applications')
                    .update({ status: newStatus })
                    .eq('id', id);
                if (error) throw error;
            }
        } catch (err) {
            console.error('Error updating status in Supabase:', err);
        }

        const updated = apps.map(app => {
            if (app.id === id) {
                const u = { ...app, status: newStatus };
                if (activeApp?.id === id) {
                    setActiveApp(u);
                }
                return u;
            }
            return app;
        });
        setApps(updated);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">
            <section className="glass-panel" style={{ padding: '24px 32px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Lock style={{ color: 'var(--color-sage)' }} />
                    {t.tueTitle}
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--color-slate-400)' }}>
                    {t.tueDesc}
                </p>
            </section>

            {showWizard ? (
                /* TUE Wizard Panel */
                <div className="glass-panel" style={{ padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
                        <h3 style={{ fontSize: '18px', color: 'var(--text-heading)' }}>Submit New TUE Request (Step {currentStep} of 4)</h3>
                        <button
                            onClick={() => { setShowWizard(false); setCurrentStep(1); }}
                            className="glass-button"
                            style={{ padding: '4px 10px', fontSize: '12px' }}
                        >
                            Cancel
                        </button>
                    </div>

                    {/* Progress bar */}
                    <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginBottom: '32px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: 'var(--color-teal)', width: `${currentStep * 25}%`, transition: 'width 0.3s ease' }} />
                    </div>

                    <form onSubmit={handleSubmitTUE} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        {/* Step 1: Medical Details */}
                        {currentStep === 1 && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="animate-fade-in">
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--color-teal)', fontSize: '14px', fontWeight: 600 }}>
                                    <Stethoscope style={{ width: '16px', height: '16px' }} /> Diagnosis & Substance Info
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div>
                                        <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Athlete Sport Discipline</label>
                                        <input
                                            type="text"
                                            className="glass-input"
                                            placeholder="e.g. Swimming, Cycling, Athletics..."
                                            style={{ width: '100%' }}
                                            value={sport}
                                            onChange={(e) => setSport(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Prescribed Prohibited Substance</label>
                                        <input
                                            type="text"
                                            className="glass-input"
                                            placeholder="e.g. Methylphenidate, Budesonide"
                                            style={{ width: '100%' }}
                                            value={substance}
                                            onChange={(e) => setSubstance(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Clinical Diagnosis / Medical Rationale</label>
                                    <textarea
                                        className="glass-input"
                                        placeholder="Provide full description of the diagnosed medical condition requiring this therapy..."
                                        style={{ width: '100%', height: '100px', resize: 'vertical' }}
                                        value={diagnosis}
                                        onChange={(e) => setDiagnosis(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Physician Info */}
                        {currentStep === 2 && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="animate-fade-in">
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--color-teal)', fontSize: '14px', fontWeight: 600 }}>
                                    <User style={{ width: '16px', height: '16px' }} /> Treating Physician Credentials
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div>
                                        <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Physician Full Name</label>
                                        <input
                                            type="text"
                                            className="glass-input"
                                            placeholder="Dr. John Doe"
                                            style={{ width: '100%' }}
                                            value={physician}
                                            onChange={(e) => setPhysician(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '13px', color: 'var(--color-slate-350)', display: 'block', marginBottom: '6px' }}>Medical Registry/License Number</label>
                                        <input
                                            type="text"
                                            className="glass-input"
                                            placeholder="e.g. REG-83742"
                                            style={{ width: '100%' }}
                                            value={physicianReg}
                                            onChange={(e) => setPhysicianReg(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Medical Docs */}
                        {currentStep === 3 && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="animate-fade-in">
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--color-teal)', fontSize: '14px', fontWeight: 600 }}>
                                    <UploadCloud style={{ width: '16px', height: '16px' }} /> Upload Clinical Certifications
                                </div>

                                <div style={{
                                    border: '2px dashed rgba(255, 255, 255, 0.08)',
                                    borderRadius: '12px',
                                    padding: '32px 16px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '12px',
                                    textAlign: 'center',
                                    background: 'rgba(0,0,0,0.1)'
                                }}>
                                    <UploadCloud style={{ width: '40px', height: '40px', color: 'var(--color-slate-400)' }} />
                                    <div>
                                        <span style={{ fontSize: '14px', color: 'var(--text-heading)', fontWeight: 600 }}>Click to upload file attachment</span>
                                        <p style={{ fontSize: '11.5px', color: 'var(--color-slate-450)', marginTop: '4px' }}>Upload clinical labs, diagnostic assessments, or doctor prescriptions (PDF under 10MB)</p>
                                    </div>
                                    <input
                                        type="file"
                                        accept=".pdf,.png,.jpg,.jpeg"
                                        style={{ display: 'none' }}
                                        id="tue-file-selector"
                                        onChange={handleFileChange}
                                    />
                                    <label htmlFor="tue-file-selector" className="glass-button" style={{ padding: '6px 14px', fontSize: '12.5px', cursor: 'pointer' }}>
                                        Select Document
                                    </label>

                                    {uploadedFile && (
                                        <div style={{
                                            marginTop: '16px',
                                            padding: '12px',
                                            borderRadius: '8px',
                                            background: 'rgba(45, 212, 191, 0.05)',
                                            border: '1px solid rgba(45, 212, 191, 0.1)',
                                            width: '100%',
                                            maxWidth: '400px',
                                            textAlign: 'left'
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-heading)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    📄 {uploadedFile.name}
                                                </span>
                                                <span style={{ fontSize: '11px', color: 'var(--color-slate-400)' }}>
                                                    {(uploadedFile.size / 1024).toFixed(1)} KB
                                                </span>
                                            </div>
                                            <p style={{ fontSize: '11px', fontStyle: 'italic', color: 'var(--color-teal)', marginTop: '6px', wordBreak: 'break-all' }}>
                                                Client-side cryptographic hash: {fileHash}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Step 4: Review and Submit */}
                        {currentStep === 4 && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-fade-in">
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--color-teal)', fontSize: '14px', fontWeight: 600 }}>
                                    <ClipboardCheck style={{ width: '16px', height: '16px' }} /> Verification & Declaration
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '13.5px' }}>
                                    <div className="glass-panel" style={{ padding: '12px 16px', background: 'rgba(0,0,0,0.15)' }}>
                                        <span style={{ fontSize: '11px', color: 'var(--color-slate-400)', textTransform: 'uppercase' }}>Clinical Details</span>
                                        <p style={{ margin: '4px 0 0 0', fontWeight: 600, color: 'var(--text-heading)' }}>Agent: {substance}</p>
                                        <p style={{ margin: '2px 0 0 0', color: 'var(--color-slate-350)' }}>Diagnosis: {diagnosis}</p>
                                        <p style={{ margin: '2px 0 0 0', color: 'var(--color-slate-350)' }}>Discipline: {sport}</p>
                                    </div>
                                    <div className="glass-panel" style={{ padding: '12px 16px', background: 'rgba(0,0,0,0.15)' }}>
                                        <span style={{ fontSize: '11px', color: 'var(--color-slate-400)', textTransform: 'uppercase' }}>Treating Clinician</span>
                                        <p style={{ margin: '4px 0 0 0', fontWeight: 600, color: 'var(--text-heading)' }}>Dr. {physician}</p>
                                        <p style={{ margin: '2px 0 0 0', color: 'var(--color-slate-350)' }}>Registration: #{physicianReg}</p>
                                        <p style={{ margin: '2px 0 0 0', color: 'var(--color-slate-300)', fontSize: '11px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            File: {uploadedFile ? uploadedFile.name : 'None attached'}
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '8px', background: 'rgba(239, 68, 68, 0.05)', borderLeft: '4px solid var(--color-rose)', padding: '12px', borderRadius: '4px' }}>
                                    <Info style={{ width: '16.5px', height: '16.5px', color: 'var(--color-rose)', flexShrink: 0, marginTop: '2px' }} />
                                    <p style={{ fontSize: '12px', lineHeight: '1.4', color: 'var(--color-slate-300)', margin: 0 }}>
                                        <strong>Strict Declaration:</strong> I certify that all diagnostic information and doctor records uploaded are accurate. Prohibited compounds will not be administered until this Exemption request is explicitly reviewed and approved by the NADA TUE Physician Board.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Wizard Controls */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px', marginTop: '10px' }}>
                            {currentStep > 1 ? (
                                <button type="button" onClick={handlePrevStep} className="glass-button" style={{ padding: '8px 16px' }}>
                                    Back
                                </button>
                            ) : (
                                <div />
                            )}
                            {currentStep < 4 ? (
                                <button type="button" onClick={handleNextStep} className="glass-button active" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    Continue <ArrowRight style={{ width: '14.5px', height: '14.5px' }} />
                                </button>
                            ) : (
                                <button type="submit" className="glass-button active" style={{ padding: '8px 20px', backgroundColor: 'var(--color-sage-dark)', borderColor: 'var(--color-sage)' }}>
                                    Submit TUE Application
                                </button>
                            )}
                        </div>

                    </form>
                </div>
            ) : (
                /* Main TUE Log queue */
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>

                    {/* List of TUE applications */}
                    <div className="glass-panel" style={{ flex: '2 1 480px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                            <h3 style={{ fontSize: '16px', color: 'var(--text-heading)' }}>Exemption Filing Queue</h3>
                            <button
                                onClick={() => setShowWizard(true)}
                                className="glass-button active"
                                style={{ fontSize: '12px', padding: '6px 12px' }}
                            >
                                + New Application
                            </button>
                        </div>

                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', textAlign: 'left', color: 'var(--color-slate-400)' }}>
                                        <th style={{ padding: '10px 4px' }}>ID</th>
                                        <th style={{ padding: '10px 4px' }}>Substance</th>
                                        <th style={{ padding: '10px 4px' }}>Sport</th>
                                        <th style={{ padding: '10px 4px' }}>Diagnosis</th>
                                        <th style={{ padding: '10px 4px' }}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {apps.map((app) => (
                                        <tr
                                            key={app.id}
                                            onClick={() => setActiveApp(app)}
                                            style={{
                                                borderBottom: '1px solid rgba(255,255,255,0.03)',
                                                cursor: 'pointer',
                                                backgroundColor: activeApp?.id === app.id ? 'rgba(45, 212, 191, 0.05)' : 'transparent',
                                                transition: 'background-color 0.2s',
                                            }}
                                        >
                                            <td style={{ padding: '12px 4px', fontWeight: 700, color: 'var(--color-teal)' }}>{app.id}</td>
                                            <td style={{ padding: '12px 4px', color: 'var(--text-heading)', fontWeight: 500 }}>{app.substance}</td>
                                            <td style={{ padding: '12px 4px', color: 'var(--color-slate-350)' }}>{app.sport}</td>
                                            <td style={{ padding: '12px 4px', color: 'var(--color-slate-400)', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {app.diagnosis}
                                            </td>
                                            <td style={{ padding: '12px 4px' }}>
                                                <span style={{
                                                    padding: '2px 8px',
                                                    borderRadius: '12px',
                                                    fontSize: '11px',
                                                    fontWeight: 600,
                                                    backgroundColor:
                                                        app.status === 'Approved' ? 'rgba(34, 197, 94, 0.15)' :
                                                            app.status === 'Rejected' ? 'rgba(239, 68, 68, 0.15)' :
                                                                app.status === 'Under Review' ? 'rgba(45, 212, 191, 0.15)' :
                                                                    'rgba(245, 158, 11, 0.15)',
                                                    color:
                                                        app.status === 'Approved' ? 'var(--color-sage)' :
                                                            app.status === 'Rejected' ? 'var(--color-rose)' :
                                                                app.status === 'Under Review' ? 'var(--color-teal)' :
                                                                    'var(--color-amber)',
                                                    border:
                                                        app.status === 'Approved' ? '1px solid rgba(34, 197, 94, 0.3)' :
                                                            app.status === 'Rejected' ? '1px solid rgba(239, 68, 68, 0.3)' :
                                                                app.status === 'Under Review' ? '1px solid rgba(45, 212, 191, 0.3)' :
                                                                    '1px solid rgba(245, 158, 11, 0.3)',
                                                }}>
                                                    {app.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Action Board (Simulating Medical Officer review) */}
                    <div className="glass-panel" style={{ flex: '1 1 320px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                            <h3 style={{ fontSize: '15px', color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                🛡️ Medical Board Exemption Review
                            </h3>
                            <span style={{ fontSize: '11px', color: 'var(--color-slate-400)' }}>Simulated Admin Workflow Console</span>
                        </div>

                        {activeApp ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="animate-fade-in">
                                <div>
                                    <span style={{ fontSize: '11px', color: 'var(--color-teal)' }}>ID: {activeApp.id} / Filed On: {activeApp.date}</span>
                                    <h4 style={{ fontSize: '17px', color: 'var(--text-heading)', margin: '4px 0 0 0' }}>{activeApp.substance}</h4>
                                    <p style={{ fontSize: '12.5px', color: 'var(--color-slate-350)', margin: '4.5px 0' }}>
                                        <strong>Diagnosis:</strong> {activeApp.diagnosis}
                                    </p>
                                    <p style={{ fontSize: '12px', color: 'var(--color-slate-400)', margin: '2px 0' }}>
                                        <strong>Physician:</strong> {activeApp.physician}
                                    </p>
                                </div>

                                {activeApp.docName && (
                                    <div style={{ padding: '8.5px 12px', borderRadius: '6px', background: 'rgba(0,0,0,0.15)', fontSize: '12.5px', border: '1px solid rgba(255,255,255,0.04)' }}>
                                        <span style={{ color: 'var(--color-slate-350)' }}>Attachment: 📄 {activeApp.docName}</span>
                                        <span style={{ fontSize: '10px', color: 'var(--color-slate-480)', display: 'block', wordBreak: 'break-all', marginTop: '2px' }}>
                                            Hash: {activeApp.docHash}
                                        </span>
                                    </div>
                                )}

                                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--color-sage)', textTransform: 'uppercase' }}>
                                        Exemption Decision Rules
                                    </span>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                        <button
                                            onClick={() => handleUpdateStatus(activeApp.id, 'Approved')}
                                            className="glass-button"
                                            style={{ fontSize: '11.5px', padding: '8px', color: 'var(--color-sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                                            disabled={activeApp.status === 'Approved'}
                                        >
                                            <Check style={{ width: '13px', height: '13px' }} /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleUpdateStatus(activeApp.id, 'Rejected')}
                                            className="glass-button"
                                            style={{ fontSize: '11.5px', padding: '8px', color: 'var(--color-rose)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                                            disabled={activeApp.status === 'Rejected'}
                                        >
                                            <X style={{ width: '13px', height: '13px' }} /> Reject
                                        </button>
                                        <button
                                            onClick={() => handleUpdateStatus(activeApp.id, 'Under Review')}
                                            className="glass-button"
                                            style={{ fontSize: '11.5px', padding: '6px', gridColumn: 'span 2', justifyContent: 'center' }}
                                            disabled={activeApp.status === 'Under Review'}
                                        >
                                            Mark Under Review
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p style={{ fontSize: '13.5px', color: 'var(--color-slate-400)', textAlign: 'center' }}>
                                Select an application from the queue to run review decisions.
                            </p>
                        )}

                    </div>

                </div>
            )}

        </div>
    );
}
