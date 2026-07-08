import React, { useState } from 'react';
import { Lock, FileUp, ShieldCheck, AlertCircle, RefreshCw, Send, Check } from 'lucide-react';

export default function WhistleblowerReport() {
    const [step, setStep] = useState(1);
    const [sport, setSport] = useState('');
    const [violationType, setViolationType] = useState('');
    const [details, setDetails] = useState('');
    const [fileName, setFileName] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [reportHash, setReportHash] = useState('');

    // Submit handler
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsUploading(true);

        // Simulate cryptographic processing / file encryption
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            setUploadProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                setIsUploading(false);
                // Generate mock SHA-256 receipt hash
                const chars = 'abcdef0123456789';
                let hash = 'SHA256-';
                for (let i = 0; i < 32; i++) {
                    hash += chars[Math.floor(Math.random() * chars.length)];
                }
                setReportHash(hash);
                setStep(4);
            }
        }, 400);
    };

    const handleFileDrop = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">
            <section className="glass-panel" style={{ padding: '32px' }}>
                {/* Portal Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '16px' }}>
                    <div>
                        <h2 style={{ fontSize: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Lock style={{ color: 'var(--color-rose)' }} />
                            Secure Whistleblower Intake
                        </h2>
                        <span style={{ fontSize: '12px', color: 'var(--color-slate-400)' }}>Zero-Knowledge Off-Grid Communication Tunnel</span>
                    </div>
                    <div className="glass-badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.08)', borderColor: 'rgba(239, 68, 68, 0.4)', color: 'var(--color-rose)', fontSize: '11px' }}>
                        Military Grade SSL
                    </div>
                </div>

                {/* Step Progress Tracker */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px', position: 'relative' }}>
                    {/* Progress bar line */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '5%',
                        width: '90%',
                        height: '2px',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        zIndex: 1,
                        transform: 'translateY(-50%)'
                    }}>
                        <div style={{
                            height: '100%',
                            width: `${((step - 1) / 3) * 100}%`,
                            backgroundColor: 'var(--color-sage-dark)',
                            transition: 'width 0.4s ease'
                        }} />
                    </div>

                    {[1, 2, 3, 4].map((s) => (
                        <div key={s} style={{
                            position: 'relative',
                            zIndex: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            width: '40px'
                        }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                backgroundColor: s < step ? 'var(--color-sage-dark)' : s === step ? 'var(--color-slate-800)' : '#070b08',
                                border: s <= step ? '2px solid var(--color-sage)' : '2px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff',
                                fontSize: '13px',
                                fontWeight: 700,
                                transition: 'all 0.3s'
                            }}>
                                {s < step ? <Check style={{ width: '14px', height: '14px', color: '#fff' }} /> : s}
                            </div>
                            <span style={{
                                fontSize: '10px',
                                color: s === step ? 'var(--color-sage)' : 'var(--color-slate-400)',
                                marginTop: '6px',
                                whiteSpace: 'nowrap',
                                fontWeight: s === step ? 600 : 500
                            }}>
                                {s === 1 ? 'Classification' : s === 2 ? 'Details' : s === 3 ? 'Evidence' : 'Receipt'}
                            </span>
                        </div>
                    ))}
                </div>

                {/* STEP 1: CLASSIFICATION */}
                {step === 1 && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <h3 style={{ fontSize: '18px', color: 'var(--text-heading)' }}>Describe Doping Incident Classification</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '13px', color: 'var(--color-slate-100)', fontWeight: 500 }}>Incriminated Sport *</label>
                            <input
                                type="text"
                                placeholder="e.g. Weightlifting, Cycling, Athletics..."
                                value={sport}
                                onChange={(e) => setSport(e.target.value)}
                                className="glass-input"
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '13px', color: 'var(--color-slate-100)', fontWeight: 500 }}>Violation Type *</label>
                            <select
                                value={violationType}
                                onChange={(e) => setViolationType(e.target.value)}
                                className="glass-input"
                                style={{ backgroundColor: '#0c120e' }}
                            >
                                <option value="">-- Choose Violation Type --</option>
                                <option value="Presence">Presence of Prohibited Substance (Failing test)</option>
                                <option value="Use">Use or Attempted Use of Prohibited Substance/Method</option>
                                <option value="Evading">Evading, Refusing, or Failing to Submit to Sample Collection</option>
                                <option value="Tampering">Tampering or Attempted Tampering with Doping Control</option>
                                <option value="Possession">Possession of Prohibited Substance / Administration</option>
                                <option value="Trafficking">Banned Substance Trafficking or Distribution</option>
                            </select>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
                            <button
                                disabled={!sport || !violationType}
                                onClick={() => setStep(2)}
                                className="glass-button glass-button-primary"
                            >
                                Continue Details
                                <Send style={{ width: '14px', height: '14px' }} />
                            </button>
                        </div>
                    </div>
                )}

                {/* STEP 2: INCIDENT DETAILS */}
                {step === 2 && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <h3 style={{ fontSize: '18px', color: 'var(--text-heading)' }}>Fact and Occurrence Description</h3>
                        <p style={{ fontSize: '13px', color: 'var(--color-slate-400)' }}>
                            Give a detailed narrative of the suspected violation. Avoid names or identifiers if you wish to remain completely anonymous, or include them if necessary to investigate. Describe events, times, dates, and locations.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '13px', color: 'var(--color-slate-100)', fontWeight: 500 }}>Narrative Details *</label>
                            <textarea
                                rows={6}
                                placeholder="Include description of activities, medical labels or syringes witnessed, dates, coach/staff involvement..."
                                value={details}
                                onChange={(e) => setDetails(e.target.value)}
                                className="glass-input"
                                style={{ resize: 'vertical', fontFamily: 'var(--font-sans)', lineHeight: '1.5' }}
                            />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
                            <button onClick={() => setStep(1)} className="glass-button">Back</button>
                            <button
                                disabled={!details}
                                onClick={() => setStep(3)}
                                className="glass-button glass-button-primary"
                            >
                                Evidence Upload
                                <Send style={{ width: '14px', height: '14px' }} />
                            </button>
                        </div>
                    </div>
                )}

                {/* STEP 3: EVIDENCE ATTACHMENT */}
                {step === 3 && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <h3 style={{ fontSize: '18px', color: 'var(--text-heading)' }}>Attach Evidentiary Materials (Optional)</h3>
                        <p style={{ fontSize: '13px', color: 'var(--color-slate-400)' }}>
                            Supporting documentation such as prescriptions, label photographs, messaging logs, or schedules markedly speeds up intelligence verification. Files are encrypted on-client.
                        </p>

                        {/* Drop Container Card */}
                        <div style={{
                            border: '2px dashed rgba(134, 239, 172, 0.2)',
                            borderRadius: '12px',
                            padding: '40px 20px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            backgroundColor: 'rgba(255,255,255,0.01)',
                            position: 'relative'
                        }}>
                            <input
                                type="file"
                                onChange={handleFileDrop}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    opacity: 0,
                                    cursor: 'pointer'
                                }}
                            />
                            <FileUp style={{ width: '40px', height: '40px', color: 'var(--color-sage)', margin: '0 auto 12px', opacity: 0.8 }} />
                            {fileName ? (
                                <div>
                                    <p style={{ fontSize: '14px', color: 'var(--text-heading)', fontWeight: 600 }}>{fileName}</p>
                                    <button onClick={(e) => { e.preventDefault(); setFileName(''); }} style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--color-rose)',
                                        fontSize: '12px',
                                        textDecoration: 'underline',
                                        marginTop: '8px',
                                        cursor: 'pointer'
                                    }}>Remove File</button>
                                </div>
                            ) : (
                                <div>
                                    <p style={{ fontSize: '14px', color: 'var(--color-slate-100)', fontWeight: 500 }}>Select files, documents, or photos</p>
                                    <p style={{ fontSize: '11px', color: 'var(--color-slate-400)', marginTop: '4px' }}>PDF, PNG, JPG files up to 25MB. Hashed upon select.</p>
                                </div>
                            )}
                        </div>

                        {/* Cryptographic processing status indicator */}
                        {isUploading && (
                            <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-teal)' }}>
                                        <RefreshCw className="spin" style={{ width: '12px', height: '12px', animation: 'spin 2s linear infinite' }} />
                                        Generating Client-Side AES-256 Hasing Tunnel
                                    </span>
                                    <span>{uploadProgress}%</span>
                                </div>
                                <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                                    <div style={{ width: `${uploadProgress}%`, height: '100%', backgroundColor: 'var(--color-teal)', transition: 'width 0.2s' }} />
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
                            <button disabled={isUploading} onClick={() => setStep(2)} className="glass-button">Back</button>
                            <button
                                disabled={isUploading}
                                onClick={handleSubmit}
                                className="glass-button glass-button-primary"
                                style={{ padding: '12px 24px' }}
                            >
                                Submit Encrypted Disclosure
                                <ShieldCheck style={{ width: '16px', height: '16px' }} />
                            </button>
                        </div>
                    </div>
                )}

                {/* STEP 4: SUBMISSION CONFIRMATION */}
                {step === 4 && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center', textAlign: 'center', padding: '10px 0' }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(34, 197, 94, 0.1)',
                            border: '2px solid var(--color-sage-dark)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 15px rgba(34, 197, 94, 0.2)'
                        }}>
                            <ShieldCheck style={{ width: '32px', height: '32px', color: 'var(--color-sage)' }} />
                        </div>

                        <div>
                            <h3 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-heading)' }}>Disclosure Dispatched Cryptographically</h3>
                            <p style={{ fontSize: '14px', color: 'var(--color-slate-400)', marginTop: '8px', maxWidth: '500px' }}>
                                Your report has been successfully digested. A zero-knowledge cryptographic key has been generated. Save this token; it acts as your sole verification credential to check resolution tracking.
                            </p>
                        </div>

                        {/* Receipt Hash Widget */}
                        <div className="glass-panel" style={{
                            padding: '16px 20px',
                            width: '100%',
                            maxWidth: '520px',
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            border: '1px solid rgba(134, 239, 172, 0.15)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px'
                        }}>
                            <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--color-sage)', fontWeight: 700, letterSpacing: '1px' }}>
                                SECURED KEY RECEIVED
                            </span>
                            <code style={{
                                fontSize: '13px',
                                color: '#fff',
                                fontFamily: 'var(--font-mono)',
                                backgroundColor: 'rgba(6, 12, 9, 0.5)',
                                padding: '10px 14px',
                                borderRadius: '6px',
                                wordBreak: 'break-all',
                                textAlign: 'center',
                                border: '1px solid rgba(255,255,255,0.04)'
                            }}>
                                {reportHash}
                            </code>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239,68,68,0.1)', maxWidth: '520px' }}>
                            <AlertCircle style={{ color: 'var(--color-rose)', flexShrink: 0, width: '18px', height: '18px' }} />
                            <p style={{ fontSize: '12px', color: 'var(--color-slate-400)', textAlign: 'left' }}>
                                <strong>WARNING:</strong> This key cannot be recovered if lost. The database does not couple keys with profiles or IP headers to preserve anonymity.
                            </p>
                        </div>

                        <button onClick={() => {
                            setStep(1);
                            setSport('');
                            setViolationType('');
                            setDetails('');
                            setFileName('');
                            setReportHash('');
                        }} className="glass-button" style={{ marginTop: '12px' }}>
                            Reset Intake Form
                        </button>
                    </div>
                )}
            </section>

            {/* CSS Animation inject */}
            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 1.5s linear infinite;
        }
      `}</style>
        </div>
    );
}
