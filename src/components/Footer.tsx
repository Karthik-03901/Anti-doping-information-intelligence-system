import { Lock, AlertCircle, FileKey } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            marginTop: 'auto',
            padding: '40px 24px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
        }}>
            {/* Security alert block */}
            <div className="glass-panel" style={{
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                borderRadius: '12px',
                backgroundColor: 'rgba(239, 68, 68, 0.03)',
                border: '1px solid rgba(239, 68, 68, 0.12)',
                maxWidth: '900px',
                margin: '0 auto',
            }}>
                <AlertCircle style={{ color: 'var(--color-rose)', flexShrink: 0, width: '20px', height: '20px' }} />
                <p style={{
                    fontSize: '13px',
                    color: 'var(--color-slate-400)',
                    textAlign: 'left',
                    lineHeight: '1.5',
                }}>
                    <strong style={{ color: 'var(--text-heading)' }}>Privacy Notice:</strong> All communications via the Secure Whistleblower Intake port are routed through military-grade hashing tunnels. Your IP address is never stored on disk. This system operates in full compliance with the WADA International Standard for Intelligence and Investigations (ISII).
                </p>
            </div>

            {/* Main Footer links & branding */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '20px',
                borderTop: '1px solid rgba(56, 189, 248, 0.05)',
                paddingTop: '24px',
                maxWidth: '1200px',
                margin: '0 auto',
                width: '100%',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Lock style={{ width: '14px', height: '14px', color: 'var(--color-sage)' }} />
                    <span style={{ fontSize: '13px', color: 'var(--color-slate-400)' }}>
                        &copy; {currentYear} ADIIS Portal. Cryptographic Integrity Warranted.
                    </span>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                    <a
                        href="https://www.wada-ama.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '13px', color: 'var(--color-sage)', textDecoration: 'none', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
                        onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                    >
                        WADA Official site
                    </a>
                    <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: 'var(--color-slate-400)' }}>
                        <FileKey style={{ width: '13px', height: '13px', color: 'var(--color-teal)' }} />
                        <span>AES-256 Enabled</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
